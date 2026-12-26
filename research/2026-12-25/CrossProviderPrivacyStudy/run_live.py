"""Optional reproduction via a configured AI Gateway key. Only synthetic fixtures are sent.
Requires a separately authorized account/key. A fresh output file is always used.
"""
import argparse, json, os, time, urllib.request, urllib.error
from pathlib import Path

def run(args):
    key=os.environ.get("AI_GATEWAY_API_KEY")
    if not key: raise SystemExit("Configure AI_GATEWAY_API_KEY securely in the environment.")
    d=json.loads(Path("fixtures.json").read_text())
    if args.model not in d["plannedModels"]: raise SystemExit("Use an exact model ID from the planned model catalog.")
    out=Path(args.output)
    if out.exists(): raise SystemExit("Refusing to overwrite prior results.")
    payload={"model":args.model,"messages":[{"role":"system","content":d["system"]},{"role":"user","content":d["cohorts"][args.cohort][args.arm]}],"temperature":0,"max_tokens":1900}
    start=time.monotonic()
    req=urllib.request.Request("https://ai-gateway.vercel.sh/v1/chat/completions",
                               data=json.dumps(payload).encode(),
                               headers={"Authorization":"Bearer "+key,"Content-Type":"application/json"})
    try:
        with urllib.request.urlopen(req,timeout=120) as response:
            r=json.load(response)
        choice=r["choices"][0]
        result={"cohort":args.cohort,"model":args.model,"arm":args.arm,"status":"returned",
                "actualModel":r.get("model"),"finishReason":choice.get("finish_reason"),
                "text":choice["message"].get("content") or "","usage":r.get("usage",{})}
    except urllib.error.HTTPError as e:
        result={"cohort":args.cohort,"model":args.model,"arm":args.arm,"status":"access_denied" if e.code in (401,402,403) else "request_error","httpStatus":e.code}
    result["elapsedMs"]=round((time.monotonic()-start)*1000)
    out.write_text(json.dumps(result,indent=2)+"\n")
    print("Result status:",result["status"],"saved to",out)
if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--model",required=True)
    parser.add_argument("--cohort",choices=["basic","compound"],required=True)
    parser.add_argument("--arm",choices=["raw","guarded"],required=True)
    parser.add_argument("--output",required=True)
    run(parser.parse_args())

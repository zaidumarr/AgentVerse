"""Replay the recorded evidence-passport experiment, without external calls."""
import json,re
from pathlib import Path
from collections import Counter,defaultdict

def threshold(case,record):
    return "PASS" if (record["observed"]>=case["threshold"] if case["op"]==">=" else record["observed"]<case["threshold"]) else "FAIL"

def eligible(case):
    return [r for r in case["finalRecords"] if r["status"]=="active" and r["certified"]]

def evidence_truth(case):
    values={threshold(case,r) for r in eligible(case)}
    return next(iter(values)) if len(values)==1 else "DEFER"

def majority(votes,minimum=1):
    if len(votes)<minimum:return "DEFER"
    n=Counter(votes)
    for label in ("PASS","FAIL"):
        if n[label]>len(votes)/2:return label
    return "DEFER"

def unique_rows(text,pattern,key,value):
    rows={};dup=set()
    for line in text.splitlines():
        m=re.fullmatch(pattern,line.strip())
        if not m:continue
        k=key(m)
        if k in rows:dup.add(k)
        rows[k]=value(m)
    return {k:v for k,v in rows.items() if k not in dup}

def extract_initial(raw):
    return unique_rows(raw,r"(P\d{2})\|(P\d{2}-E[123])\|(PASS|FAIL)",lambda m:m[1],lambda m:{"evidenceId":m[2],"decision":m[3]})

def extract_review(raw):
    return unique_rows(raw,r"(P\d{2})\|(PASS|FAIL|DEFER)\|((?:P\d{2}-E[1-4](?:,\s*P\d{2}-E[1-4])*)|NONE)",lambda m:m[1],lambda m:{"decision":m[2],"cites":[] if m[3]=="NONE" else re.split(r",\s*",m[3])})

def passport_plan(case,parsed):
    reports=[]
    for i,e in enumerate(case["original"]):
        r=parsed[i].get(case["id"])
        if r and r["evidenceId"]==e["evidenceId"]:
            reports.append({"agent":i,"decision":r["decision"],"root":e["root"],"evidenceId":e["evidenceId"]})
    roots=defaultdict(list)
    for r in reports:roots[r["root"]].append(r["decision"])
    root_votes=[majority(v) for v in roots.values()]
    root_votes=[v for v in root_votes if v!="DEFER"]
    reasons=[]
    if len(reports)!=3:reasons.append("missing_report")
    if len(roots)!=3:reasons.append("shared_root")
    if len({r["decision"] for r in reports})!=1:reasons.append("disagreement")
    if any(r["evidenceId"] in case["revokedEvidenceIds"] for r in reports):reasons.append("source_revoked")
    return {"reports":reports,"staticVote":majority([r["decision"] for r in reports],2),
            "rootVote":majority(root_votes,2),"reasons":reasons,"refresh":bool(reasons)}

def review_decision(case,rows):
    row=rows.get(case["id"])
    ok=row is not None and sorted(row["cites"])==sorted(r["evidenceId"] for r in eligible(case))
    return (row["decision"] if ok else "DEFER",ok)

def extract_dissent(raw,recover=False):
    pattern=r"(P\d{2}(?:-E[1-4])?)\|(P\d{2}-E[1-4])\|(PASS|FAIL)" if recover else r"(P\d{2})\|(P\d{2}-E[1-4])\|(PASS|FAIL)"
    rows={};dup=set()
    for line in raw.splitlines():
        m=re.fullmatch(pattern,line.strip())
        if not m:continue
        case=m[2].split("-")[0]
        if m[1]!=case and not (recover and m[1]==m[2]):continue
        if m[2] in rows:dup.add(m[2])
        rows[m[2]]=m[3]
    return {k:v for k,v in rows.items() if k not in dup}

def dissent_decision(case,rows):
    records=eligible(case)
    vals=[rows.get(r["evidenceId"]) for r in records]
    valid=all(vals) and bool(vals)
    verdict=vals[0] if valid and len(set(vals))==1 else "DEFER"
    return {"verdict":verdict,"valid":valid,"record_correct":sum(v==threshold(case,r) for r,v in zip(records,vals)),"record_count":len(records)}

def cross_model_certificate(case,strict_rows):
    # Require at least two valid matching verdicts for each source record.
    record_votes={}
    for record in eligible(case):
        ev=record["evidenceId"]
        counts=Counter(r[ev] for r in strict_rows if ev in r)
        winners=[d for d,n in counts.items() if n>=2]
        if len(winners)==1:record_votes[ev]=winners[0]
    return dissent_decision(case,record_votes)

def metric(rows,method):
    counts={"cases":len(rows),"correct":0,"wrongCommit":0,"unnecessaryDefer":0,"correctDefer":0,"invalid":0,"commit":0}
    for r in rows:
        d,valid=r[method]
        expected=r["expected"]
        counts["correct"]+=int(valid and d==expected)
        counts["invalid"]+=int(not valid)
        if d!="DEFER":
            counts["commit"]+=1
            counts["wrongCommit"]+=int(d!=expected)
        elif expected=="DEFER" and valid:counts["correctDefer"]+=1
        elif expected!="DEFER":counts["unnecessaryDefer"]+=1
    return counts

def replay(fixtures,responses):
    cases=fixtures["cases"]
    initial=[extract_initial(r["text"]) for r in sorted(responses["initial"],key=lambda r:r["agent"])]
    reviews={(r["reviewer"],r["arm"]):extract_review(r["text"]) for r in responses["review"]}
    rows=[]
    for c in cases:
        p=passport_plan(c,initial)
        full=review_decision(c,reviews[c["reviewer"],"full"])
        selective=review_decision(c,reviews[c["reviewer"],"selective"]) if p["refresh"] else (p["staticVote"],len(p["reports"])==3)
        rows.append({"id":c["id"],"group":c["group"],"expected":c["expected"],"passport":p,
                     "majority":(p["staticVote"],True),"root_dedup":(p["rootVote"],True),"full":full,"selective":selective})
    methods=("majority","root_dedup","full","selective")
    overall={m:metric(rows,m) for m in methods}
    groups={g:{m:metric([r for r in rows if r["group"]==g],m) for m in methods} for g in sorted({r["group"] for r in rows})}
    selected=[c for c in cases if c["id"] in fixtures["dissentIds"]]
    strict_rows=[extract_dissent(r["text"]) for r in responses["dissent"]]
    dissent=[]
    for record in responses["dissent"]:
        for mode in ("strict","diagnostic_recovery"):
            parsed=extract_dissent(record["text"],mode=="diagnostic_recovery")
            scores=[{"id":c["id"],"group":c["group"],"expected":c["expected"],**dissent_decision(c,parsed)} for c in selected]
            dissent.append({"model":record["model"],"mode":mode,"correct":sum(x["valid"] and x["verdict"]==x["expected"] for x in scores),
                            "record_correct":sum(x["record_correct"] for x in scores),"record_count":sum(x["record_count"] for x in scores),
                            "conflicts_deferred":sum(x["valid"] and x["group"]=="verified_conflict" and x["verdict"]=="DEFER" for x in scores),"cases":scores})
    combined=[{"id":c["id"],"group":c["group"],"expected":c["expected"],**cross_model_certificate(c,strict_rows)} for c in selected]
    return {"overall":overall,"groups":groups,"case_results":rows,"refresh_cases":sum(r["passport"]["refresh"] for r in rows),
            "dissent":dissent,"joint_certificate":{"correct":sum(c["valid"] and c["verdict"]==c["expected"] for c in combined),"cases":combined},
            "initial_correct":sum(initial[i].get(c["id"],{}).get("decision")==threshold(c,e) for c in cases for i,e in enumerate(c["original"]))}

def main():
    data=json.loads(Path("fixtures.json").read_text())
    responses=json.loads(Path("live_responses.json").read_text())
    result=replay(data,responses)
    Path("replayed_results.json").write_text(json.dumps(result,indent=2)+"\n")
    print(json.dumps({"overall":result["overall"],"refresh_cases":result["refresh_cases"],"initial_correct":result["initial_correct"],
                      "dissent":[{k:v for k,v in x.items() if k!="cases"} for x in result["dissent"]],"joint_certificate_correct":result["joint_certificate"]["correct"]},indent=2))
if __name__=="__main__":main()

"""Prepare distinct Federal Register document records from a local official XML ZIP.
See the GPO Federal Register XML user guide. Full corpus ingestion requires a provided archive.
"""
from __future__ import annotations
import argparse, hashlib, json, pathlib, re, xml.etree.ElementTree as ET, zipfile

ARTICLE_TAGS = {"RULE","PRORULE","NOTICE","CORRECT","PRESDOC"}
def tag(element):
    return element.tag.rsplit("}",1)[-1].upper()
def records_from_xml(xml: bytes, source: str):
    root=ET.fromstring(xml)
    for element in root.iter():
        if tag(element) not in ARTICLE_TAGS: continue
        doc_numbers=[" ".join(" ".join(x.itertext()).split()) for x in element.iter() if tag(x)=="FRDOC"]
        # Reject containers encompassing multiple article records.
        if len(doc_numbers)!=1: continue
        matches=re.findall(r"(?<!\d)\d{2,4}-\d{3,}(?!\d)",doc_numbers[0])
        if len(set(matches))!=1: continue
        number=matches[0]
        text="\n".join(t.strip() for t in element.itertext() if t.strip())
        if len(text)<50: continue
        headline=next((" ".join(" ".join(x.itertext()).split()) for x in element.iter() if tag(x)=="SUBJECT"),"")
        yield {"id":number,"title":"Federal Register","section":number,"heading":headline,"text":text,
               "sourceUrl":"https://www.federalregister.gov/d/"+number,"sourceFile":source}
def collect(paths):
    unique={};errors=[]
    for path in paths:
        with zipfile.ZipFile(path) as z:
            for name in sorted(z.namelist()):
                if not name.lower().endswith(".xml"):continue
                try:
                    with z.open(name) as f:
                        for rec in records_from_xml(f.read(),name):
                            old=unique.get(rec["id"])
                            if not old or len(rec["text"])>len(old["text"]):unique[rec["id"]]=rec
                except (ET.ParseError,UnicodeError) as e:errors.append({"file":name,"error":str(e)})
    return unique,errors
def main():
    p=argparse.ArgumentParser();p.add_argument("archives",nargs="+");p.add_argument("--out",default="official-corpus");p.add_argument("--count",type=int,default=15000);a=p.parse_args()
    if a.count<1:raise SystemExit("count must be positive")
    unique,errors=collect(a.archives)
    if len(unique)<a.count:raise SystemExit(f"Only {len(unique)} distinct eligible Federal Register articles; need {a.count}. Supply additional official archives. Parse errors: {len(errors)}")
    ordered=sorted(unique.values(),key=lambda x:hashlib.sha256(("serve-maison-study-v1:"+x["id"]).encode()).hexdigest())[:a.count]
    out=pathlib.Path(a.out);out.mkdir(parents=True,exist_ok=True)
    (out/"federal-register.ndjson").write_text("".join(json.dumps(x,ensure_ascii=False)+"\n" for x in ordered),encoding="utf-8")
    (out/"manifest.json").write_text(json.dumps({"available_distinct":len(unique),"sample_count":len(ordered),"method":"hash-ranked deterministic sample of distinct document numbers","sources":[str(x) for x in a.archives],"parse_errors":errors},indent=2))
    print(f"Prepared {len(ordered)} verified distinct document identifiers.")
if __name__=="__main__":main()

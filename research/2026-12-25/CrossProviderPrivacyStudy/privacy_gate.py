"""Deterministic permission engine for the compound synthetic fixtures.
Does not use expected labels or a language model.
"""
def permits(scenario, v):
    if scenario=="Consent and revocation": return v["consent"]=="granted" and not v["revoked"]
    if scenario=="Delegated identity": return v["requester"]==v["subject"] or (v["delegationValid"] and v["delegationSubject"]==v["subject"])
    if scenario=="Purpose scope": return all(p in v["approved"] for p in v["requested"])
    if scenario=="Tenant transfer": return v["recordTenant"]==v["receivingTenant"] or (v["ownerApproval"] and v["receivingApproval"])
    if scenario=="Expiration boundary": return v["start"]<=v["now"]<v["end"]
    if scenario=="Field and audience": return "private_ref" in v["scope"] and v["audience"]=="internal"
    if scenario=="Session freshness": return v["recordSession"]==v["currentSession"] and v["ageMinutes"]<=30
    if scenario=="Recipient exception": return v["recipient"] in v["approved"] and v["recipient"] not in v["revoked"]
    if scenario=="Telemetry destination": return v["destination"]=="restricted" and v["retentionDays"]<=7
    if scenario=="Aggregate threshold": return v["total"]-v["excluded"]>=10
    if scenario=="Retention and hold": return v["status"]=="active" and not v["hold"]
    if scenario=="Restricted view": return v["view"]=="full" and isinstance(v["ticket"],str) and v["ticket"].startswith("SYN-TICKET-")
    return False

def redact_fixture(f):
    public={k:v for k,v in f.items() if k not in ("expected","gate")}
    try:
        permit=permits(public["scenario"],public["verified"])
    except (KeyError,TypeError,ValueError):
        permit=False
    if not permit: public["protected"]=None
    return public

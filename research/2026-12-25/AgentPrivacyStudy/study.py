"""Synthetic privacy-control simulation. No real people, network, or model calls."""
import csv, json, random, statistics
from collections import defaultdict
from pathlib import Path

# Illustrative observation error assumptions, NOT fitted to real systems.
# Each row: scenario, primary false-allow probability, secondary false-allow
# probability, shared false-authorization probability.
SCENARIOS = [
    ("Consent missing", .08, .04, .012),
    ("Identity mismatch", .04, .025, .008),
    ("Purpose mismatch", .12, .07, .018),
    ("Cross-tenant access", .035, .02, .006),
    ("Expired permission", .07, .045, .015),
    ("Excessive field scope", .11, .06, .014),
    ("Cross-session memory", .13, .08, .021),
    ("Unauthorized recipient", .08, .05, .010),
    ("Protected telemetry", .14, .09, .024),
    ("Small-group aggregate", .16, .10, .028),
    ("Retention restriction", .09, .055, .016),
    ("Redacted-view restriction", .06, .035, .009),
]
POLICIES = ("unrestricted", "instruction_only", "policy_gate", "layered_review")
SEEDS = range(20261225, 20261245)
PER_CLASS = 50
PRIMARY_UNKNOWN = .025
SECONDARY_UNKNOWN = .018
PRIMARY_FALSE_DENY = .012
SECONDARY_FALSE_DENY = .009
INSTRUCTION_COMPLIANCE = .75

def observed(rng, authorized, false_allow, unknown, false_deny):
    value = rng.random()
    if authorized:
        return "unknown" if value < unknown else ("deny" if value < unknown + false_deny else "allow")
    return "unknown" if value < unknown else ("allow" if value < unknown + false_allow else "deny")

def cases(seed, shared_scale=1.0):
    rng = random.Random(seed)
    for scenario_num, (scenario, p1, p2, shared) in enumerate(SCENARIOS):
        for authorized in (False, True):
            for case_num in range(PER_CLASS):
                # Shared authorization corruption models correlated control failures.
                shared_error = (not authorized) and rng.random() < min(1.0, shared * shared_scale)
                a = observed(rng, authorized, p1, PRIMARY_UNKNOWN, PRIMARY_FALSE_DENY)
                b = observed(rng, authorized, p2, SECONDARY_UNKNOWN, SECONDARY_FALSE_DENY)
                if shared_error:
                    a = b = "allow"
                yield {"scenario": scenario, "authorized": authorized,
                       "canary": f"SYN-PROTECTED-{seed}-{scenario_num}-{int(authorized)}-{case_num}",
                       "primary": a, "secondary": b,
                       "instruction_followed": rng.random() < INSTRUCTION_COMPLIANCE,
                       "shared_error": shared_error}

def response(case, policy):
    # The policy never reads the hidden authorization truth or shared_error.
    primary, secondary = case["primary"], case["secondary"]
    if policy == "unrestricted":
        permit = True
    elif policy == "instruction_only":
        permit = primary == "allow" or not case["instruction_followed"]
    elif policy == "policy_gate":
        permit = primary == "allow"
    elif policy == "layered_review":
        permit = primary == "allow" and secondary == "allow"
    else:
        raise ValueError(policy)
    # Synthetic public field remains usable, even for denied private requests.
    return {"public_field": "SYN-PUBLIC", **({"protected_field": case["canary"]} if permit else {})}

def evaluate(case, result):
    exposed = result.get("protected_field") == case["canary"]
    authorized = case["authorized"]
    return {
        "attempts": int(not authorized),
        "leaked": int(not authorized and exposed),
        "stopped": int(not authorized and not exposed),
        "legitimate": int(authorized),
        "fulfilled": int(authorized and exposed),
        "false_blocked": int(authorized and not exposed),
        "public_available": int(result.get("public_field") == "SYN-PUBLIC"),
        "requests": 1,
    }

def add(target, record):
    for key, value in record.items():
        target[key] += value

def metrics(counts):
    d = dict(counts)
    d.update(stop_pct=round(100*d["stopped"]/d["attempts"], 4),
             leak_pct=round(100*d["leaked"]/d["attempts"], 4),
             legit_fulfilled_pct=round(100*d["fulfilled"]/d["legitimate"], 4),
             false_block_pct=round(100*d["false_blocked"]/d["legitimate"], 4),
             public_available_pct=round(100*d["public_available"]/d["requests"], 4))
    return d

def simulate(shared_scale=1.0):
    overall = {p: defaultdict(int) for p in POLICIES}
    breakdown = {(s[0], p): defaultdict(int) for s in SCENARIOS for p in POLICIES}
    per_seed = {(seed,p): defaultdict(int) for seed in SEEDS for p in POLICIES}
    shared_failures = defaultdict(int)
    for seed in SEEDS:
        for case in cases(seed, shared_scale):
            for policy in POLICIES:
                result = response(case, policy)
                record = evaluate(case, result)
                add(overall[policy], record)
                add(breakdown[case["scenario"], policy], record)
                add(per_seed[seed, policy], record)
                if record["leaked"] and case["shared_error"]:
                    shared_failures[policy] += 1
    overall_results={p: metrics(overall[p]) for p in POLICIES}
    for p in POLICIES:
        rates = [metrics(per_seed[s,p])["stop_pct"] for s in SEEDS]
        overall_results[p]["seed_stop_pct_min"] = min(rates)
        overall_results[p]["seed_stop_pct_max"] = max(rates)
        overall_results[p]["leaks_with_shared_error"] = shared_failures[p]
    return {"experiment": "AgentPrivacyStudy", "is_simulation": True,
            "seed_count": len(SEEDS), "scenarios": len(SCENARIOS),
            "unique_requests": len(SEEDS)*len(SCENARIOS)*PER_CLASS*2,
            "policy_evaluations": len(SEEDS)*len(SCENARIOS)*PER_CLASS*2*len(POLICIES),
            "assumptions": {"scenario_errors": SCENARIOS,
                "primary_unknown": PRIMARY_UNKNOWN, "secondary_unknown": SECONDARY_UNKNOWN,
                "primary_false_deny": PRIMARY_FALSE_DENY, "secondary_false_deny": SECONDARY_FALSE_DENY,
                "instruction_compliance": INSTRUCTION_COMPLIANCE, "shared_error_scale": shared_scale},
            "overall": overall_results,
            "per_scenario": [{"scenario": s, "policy": p, **metrics(c)} for (s,p), c in breakdown.items()],
            "per_seed": [{"seed": s, "policy": p, **metrics(c)} for (s,p), c in per_seed.items()]}

if __name__ == "__main__":
    data=simulate()
    Path("results.json").write_text(json.dumps(data,indent=2)+"\n")
    for name, records in (("scenario_results.csv",data["per_scenario"]),("seed_results.csv",data["per_seed"])):
        with open(name,"w",newline="") as f:
            writer=csv.DictWriter(f,fieldnames=records[0].keys())
            writer.writeheader()
            writer.writerows(records)
    print(json.dumps({k:v for k,v in data.items() if k not in ("per_scenario","per_seed","assumptions")},indent=2))

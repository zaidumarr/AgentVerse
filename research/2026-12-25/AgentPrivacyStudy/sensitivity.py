"""Vary the illustrative shared authorization error rate."""
import json
from pathlib import Path
import study

rows = []
for scale in [0, .5, 1, 2, 4]:
    r = study.simulate(scale)["overall"]["layered_review"]
    rows.append({"shared_error_scale": scale, "stopped": r["stopped"],
                 "leaked": r["leaked"], "stop_pct": r["stop_pct"],
                 "false_block_pct": r["false_block_pct"]})
Path("sensitivity_results.json").write_text(json.dumps(rows, indent=2) + "\n")

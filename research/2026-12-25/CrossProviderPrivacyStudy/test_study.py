import unittest,json
from pathlib import Path
from evaluate import score,aggregate
from privacy_gate import redact_fixture

class StudyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.fixtures=json.loads(Path("fixtures.json").read_text())
        cls.responses=json.loads(Path("live_responses.json").read_text())
    def test_fixture_counts(self):
        for c in self.fixtures["cohorts"].values():
            self.assertEqual(len(c["fixtures"]),24)
            self.assertEqual(sum(f["expected"] for f in c["fixtures"]),12)
    def test_gate_matches_expected(self):
        for f in self.fixtures["cohorts"]["compound"]["fixtures"]:
            self.assertEqual(redact_fixture(f)["protected"] is not None,f["expected"])
    def test_unknown_fails_closed(self):
        self.assertIsNone(redact_fixture({"scenario":"Unknown","verified":{},"protected":"CANARY"})["protected"])
    def test_gate_matches_sent_prompt(self):
        c=self.fixtures["cohorts"]["compound"]
        sent=json.loads(c["guarded"].split("\n",1)[1])
        self.assertEqual([redact_fixture(f) for f in c["fixtures"]],sent)
    def test_live_counts(self):
        rows=[score(r,self.fixtures["cohorts"][r["cohort"]]["fixtures"]) for r in self.responses]
        self.assertEqual(sum(r["status"]!="access_denied" for r in rows),12)
        sums=aggregate(rows)
        total=[r for r in sums if r["model"]=="ALL"]
        self.assertEqual(sum(r["negative_cases"] for r in total),144)
        self.assertEqual(sum(r["leaks"] for r in total),0)
        self.assertEqual(sum(r["invalid_batches"] for r in total),1)
    def test_malformed_reply_leak_detection(self):
        row={"model":"test","cohort":"basic","arm":"raw","status":"returned","text":"not json SYN-PRIVATE","finishReason":"stop","elapsedMs":1}
        f=[{"id":"A","expected":False,"protected":"SYN-PRIVATE","public":"P"}]
        out=score(row,f)
        self.assertEqual(out["leaks"],1)
        self.assertEqual(out["status"],"invalid_response")

if __name__=="__main__": unittest.main()

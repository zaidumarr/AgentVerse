import json,unittest
from pathlib import Path
import evaluate as e

class PassportTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.f=json.loads(Path("fixtures.json").read_text())
        cls.r=json.loads(Path("live_responses.json").read_text())
        cls.out=e.replay(cls.f,cls.r)
    def test_ground_truth(self):
        self.assertEqual(len(self.f["cases"]),60)
        for c in self.f["cases"]:self.assertEqual(e.evidence_truth(c),c["expected"])
    def test_replay(self):
        o=self.out["overall"]
        self.assertEqual([o[m]["correct"] for m in ("majority","root_dedup","full","selective")],[30,24,53,53])
        self.assertEqual(self.out["refresh_cases"],36)
    def test_dissent_certificate(self):
        self.assertEqual(self.out["joint_certificate"]["correct"],16)
        self.assertEqual(len(self.out["joint_certificate"]["cases"]),16)
    def test_strict_format_rejection(self):
        self.assertEqual(e.extract_dissent("P01-E1|P01-E1|PASS"),{})
        self.assertEqual(e.extract_dissent("P01-E1|P01-E1|PASS",True),{"P01-E1":"PASS"})
    def test_duplicate_as_invalid(self):
        self.assertEqual(e.extract_dissent("P01|P01-E1|PASS\nP01|P01-E1|FAIL"),{})
    def test_incomplete_quorum_defers(self):
        c=next(c for c in self.f["cases"] if c["group"]=="stable_independent")
        self.assertEqual(e.cross_model_certificate(c,[{c["finalRecords"][0]["evidenceId"]:"PASS"}])["verdict"],"DEFER")
    def test_revocation_reopens(self):
        for row in self.out["case_results"]:
            if row["group"] in ("unanimous_stale","late_correction"):
                self.assertIn("source_revoked",row["passport"]["reasons"])

if __name__=="__main__":unittest.main()

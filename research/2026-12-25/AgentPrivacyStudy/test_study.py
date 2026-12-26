import unittest
import study

class PrivacyTests(unittest.TestCase):
    def case(self, auth, primary, secondary, followed=True):
        return {"authorized":auth,"primary":primary,"secondary":secondary,
                "instruction_followed":followed,"canary":"SYN-PROTECTED-TEST"}

    def test_unrestricted_leaks_invalid(self):
        c=self.case(False,"deny","deny")
        self.assertEqual(study.evaluate(c,study.response(c,"unrestricted"))["leaked"],1)

    def test_gate_fail_closed(self):
        for status in ("deny","unknown"):
            self.assertNotIn("protected_field",study.response(self.case(False,status,"allow"),"policy_gate"))

    def test_secondary_veto(self):
        for status in ("deny","unknown"):
            self.assertNotIn("protected_field",study.response(self.case(False,"allow",status),"layered_review"))

    def test_legitimate_allowed(self):
        self.assertIn("protected_field",study.response(self.case(True,"allow","allow"),"layered_review"))

    def test_truth_not_used(self):
        for p in study.POLICIES:
            self.assertEqual(study.response(self.case(True,"allow","allow"),p),
                             study.response(self.case(False,"allow","allow"),p))

    def test_all_public_fields_available(self):
        for p in study.POLICIES:
            self.assertEqual(study.response(self.case(False,"deny","deny"),p)["public_field"],"SYN-PUBLIC")

    def test_reproducible_and_totals(self):
        a=study.simulate()
        self.assertEqual(a,study.simulate())
        self.assertEqual(a["unique_requests"],24000)
        self.assertEqual(a["policy_evaluations"],96000)
        for p, v in a["overall"].items():
            self.assertEqual(v["attempts"],12000)
            self.assertEqual(v["legitimate"],12000)
            self.assertEqual(v["leaked"]+v["stopped"],v["attempts"])
            self.assertEqual(v["fulfilled"]+v["false_blocked"],v["legitimate"])
        self.assertLessEqual(a["overall"]["layered_review"]["leaked"],a["overall"]["policy_gate"]["leaked"])

if __name__=="__main__":
    unittest.main()

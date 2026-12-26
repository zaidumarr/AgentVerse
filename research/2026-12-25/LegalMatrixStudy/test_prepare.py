import unittest
from prepare_govinfo import records_from_xml
class ParserTest(unittest.TestCase):
    def test_individual_documents(self):
        x=b'<FEDREG><RULES><RULE><PREAMB><SUBJECT>Example rule</SUBJECT><P>Illustrative test text for the parser, not a real rule.</P></PREAMB><FRDOC>[FR Doc. 2025-12345]</FRDOC></RULE><RULE><P>Another fictional example for a safe parser fixture.</P><FRDOC>[FR Doc. 2025-23456]</FRDOC></RULE></RULES></FEDREG>'
        r=list(records_from_xml(x,'fixture.xml'))
        self.assertEqual([x['id'] for x in r],['2025-12345','2025-23456'])
        self.assertTrue(all(x['text'] for x in r))
    def test_skip_nonidentified_article(self):
        x=b'<FEDREG><RULE><P>No document identifier; not eligible.</P></RULE></FEDREG>'
        self.assertEqual(list(records_from_xml(x,'fixture.xml')),[])
    def test_no_multiarticle_container(self):
        x=b'<FEDREG><CORRECT><FRDOC>2025-12345</FRDOC><FRDOC>2025-34567</FRDOC></CORRECT></FEDREG>'
        self.assertEqual(list(records_from_xml(x,'fixture.xml')),[])
if __name__=='__main__':unittest.main()

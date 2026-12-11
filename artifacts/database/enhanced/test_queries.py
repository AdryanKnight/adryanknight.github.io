import unittest
from queries import build_filter_query, FILTERS
class QueryTests(unittest.TestCase):
    def test_reset(self): self.assertEqual(build_filter_query('Reset'),{})
    def test_invalid(self):
        with self.assertRaises(ValueError): build_filter_query('unknown')
    def test_filters(self):
        for name,(sex,low,high,breeds) in FILTERS.items():
            q=build_filter_query(name)
            self.assertEqual(q['animal_type'],'Dog')
            self.assertEqual(q['sex_upon_outcome'],sex)
            self.assertEqual(q['age_upon_outcome_in_weeks'],{'$gte':low,'$lte':high})
            self.assertEqual(len(q['$or']),len(breeds))
if __name__=='__main__': unittest.main()

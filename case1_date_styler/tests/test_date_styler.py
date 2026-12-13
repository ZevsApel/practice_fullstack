import unittest
import sys
from pathlib import Path
from datetime import date

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from date_styler import (
    calculate_age,
    format_birth_date_with_stars,
    is_leap_year,
    render_stars,
    weekday_name,
)


class DateStylerTests(unittest.TestCase):
    def test_weekday(self):
        self.assertEqual(weekday_name(date(2000, 1, 1)), "суббота")

    def test_leap_year_rules(self):
        self.assertTrue(is_leap_year(2000))
        self.assertFalse(is_leap_year(1900))
        self.assertTrue(is_leap_year(2024))
        self.assertFalse(is_leap_year(2025))

    def test_age_before_and_after_birthday(self):
        birth = date(2000, 12, 14)
        self.assertEqual(calculate_age(birth, date(2026, 12, 13)), 25)
        self.assertEqual(calculate_age(birth, date(2026, 12, 14)), 26)

    def test_future_birth_date_is_rejected(self):
        with self.assertRaises(ValueError):
            calculate_age(date(2027, 1, 1), date(2026, 12, 13))

    def test_star_output_shape(self):
        output = render_stars("12 03 2024")
        self.assertEqual(len(output.splitlines()), 5)
        self.assertIn("***", output)
        self.assertEqual(format_birth_date_with_stars(date(2024, 3, 12)), output)


if __name__ == "__main__":
    unittest.main()

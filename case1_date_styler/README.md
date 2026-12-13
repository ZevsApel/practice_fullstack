# Кейс-задача № 1 — стилистическое преобразование даты

Программа последовательно запрашивает день, месяц и год рождения. Используются функции `weekday_name`, `is_leap_year`, `calculate_age` и `format_birth_date_with_stars`. Дата проверяется стандартным классом `datetime.date`, поэтому невозможные даты (например, 31 февраля) не принимаются.

Запуск: `python date_styler.py`

Проверка: из корня комплекта `python -m unittest discover -s case1_date_styler/tests -v`.

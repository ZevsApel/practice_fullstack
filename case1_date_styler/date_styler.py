"""Консольная программа для анализа даты рождения и вывода цифр звёздочками."""

from __future__ import annotations

from datetime import date

WEEKDAYS_RU = (
    "понедельник",
    "вторник",
    "среда",
    "четверг",
    "пятница",
    "суббота",
    "воскресенье",
)

# Цифры представлены матрицами 3 x 5, как на простом электронном табло.
DIGITS = {
    "0": ("***", "* *", "* *", "* *", "***"),
    "1": ("  *", "  *", "  *", "  *", "  *"),
    "2": ("***", "  *", "***", "*  ", "***"),
    "3": ("***", "  *", "***", "  *", "***"),
    "4": ("* *", "* *", "***", "  *", "  *"),
    "5": ("***", "*  ", "***", "  *", "***"),
    "6": ("***", "*  ", "***", "* *", "***"),
    "7": ("***", "  *", "  *", "  *", "  *"),
    "8": ("***", "* *", "***", "* *", "***"),
    "9": ("***", "* *", "***", "  *", "***"),
}


def weekday_name(birth_date: date) -> str:
    """Возвращает название дня недели на русском языке."""
    return WEEKDAYS_RU[birth_date.weekday()]


def is_leap_year(year: int) -> bool:
    """Проверяет год по григорианскому правилу високосности."""
    return year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)


def calculate_age(birth_date: date, today: date | None = None) -> int:
    """Вычисляет полный возраст в годах на указанную дату (по умолчанию сегодня)."""
    reference_date = today or date.today()
    if birth_date > reference_date:
        raise ValueError("Дата рождения не может находиться в будущем.")

    birthday_this_year_day = birth_date.day
    birthday_this_year_month = birth_date.month
    # Для родившихся 29 февраля в невисокосный год считаем годовщиной 28 февраля.
    if birth_date.month == 2 and birth_date.day == 29 and not is_leap_year(reference_date.year):
        birthday_this_year_day = 28

    age = reference_date.year - birth_date.year
    if (reference_date.month, reference_date.day) < (birthday_this_year_month, birthday_this_year_day):
        age -= 1
    return age


def render_stars(value: str) -> str:
    """Преобразует строку из цифр и пробелов в строки символов '*'."""
    if not value or any(char not in "0123456789 " for char in value):
        raise ValueError("Для вывода допускаются только цифры и пробелы.")

    rows: list[str] = []
    for row_index in range(5):
        parts: list[str] = []
        for char in value:
            if char == " ":
                parts.append("    ")
            else:
                parts.append(DIGITS[char][row_index])
        rows.append(" ".join(parts))
    return "\n".join(rows)


def format_birth_date_with_stars(birth_date: date) -> str:
    """Возвращает дату в порядке дд мм гггг, где цифры нарисованы звёздочками."""
    date_text = f"{birth_date.day:02d} {birth_date.month:02d} {birth_date.year:04d}"
    return render_stars(date_text)


def read_birth_date() -> date:
    """Последовательно запрашивает день, месяц и год и проверяет календарную дату."""
    try:
        day = int(input("Введите день рождения: ").strip())
        month = int(input("Введите месяц рождения: ").strip())
        year = int(input("Введите год рождения: ").strip())
        return date(year, month, day)
    except ValueError as error:
        raise ValueError("Введите существующую дату: день, месяц и год должны быть корректными числами.") from error


def main() -> None:
    print("Программа анализа даты рождения")
    try:
        birth_date = read_birth_date()
        today = date.today()
        age = calculate_age(birth_date, today)
        print(f"\nДата рождения: {birth_date:%d.%m.%Y}")
        print(f"День недели: {weekday_name(birth_date)}")
        print(f"Год високосный: {'да' if is_leap_year(birth_date.year) else 'нет'}")
        print(f"Полных лет: {age}")
        print("\nДата рождения на электронном табло:")
        print(format_birth_date_with_stars(birth_date))
    except ValueError as error:
        print(f"Ошибка: {error}")


if __name__ == "__main__":
    main()

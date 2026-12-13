from django.db import models


class Visitor(models.Model):
    """Имя посетителя, сохранённое после отправки формы."""
    name = models.CharField("Имя", max_length=100)

    def __str__(self) -> str:
        return self.name

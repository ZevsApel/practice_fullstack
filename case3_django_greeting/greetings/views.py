from django.db import DatabaseError
from django.shortcuts import render
from django.views.decorators.http import require_http_methods

from .forms import NameForm
from .models import Visitor


@require_http_methods(["GET", "POST"])
def home(request):
    """Показывает форму, сохраняет корректное имя и выводит приветствие."""
    greeting_name = None
    # Передаём POST-данные даже тогда, когда форма пришла полностью пустой.
    form_data = request.POST if request.method == "POST" else None
    form = NameForm(form_data)
    database_error = None

    if request.method == "POST" and form.is_valid():
        greeting_name = form.cleaned_data["name"]
        try:
            Visitor.objects.create(name=greeting_name)
        except DatabaseError:
            greeting_name = None
            database_error = "Не удалось сохранить имя. Повторите попытку позже."

    return render(
        request,
        "greetings/home.html",
        {
            "form": form,
            "greeting_name": greeting_name,
            "database_error": database_error,
        },
    )

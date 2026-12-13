from django import forms


class NameForm(forms.Form):
    name = forms.CharField(
        label="Ваше имя",
        max_length=100,
        strip=False,
        error_messages={
            "required": "Пожалуйста, введите имя.",
            "max_length": "Имя не должно превышать 100 символов.",
        },
        widget=forms.TextInput(
            attrs={
                "class": "form-input",
                "placeholder": "Например, Анна",
                "autocomplete": "given-name",
            }
        ),
    )

    def clean_name(self):
        name = self.cleaned_data["name"].strip()
        if not name:
            raise forms.ValidationError("Имя не может состоять только из пробелов.")
        return name

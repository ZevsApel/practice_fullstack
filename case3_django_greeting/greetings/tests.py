from django.test import TestCase, Client
from django.urls import reverse

from .models import Visitor


class GreetingViewTests(TestCase):
    def test_home_page_shows_form(self):
        response = self.client.get(reverse("home"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Ваше имя")

    def test_valid_name_is_saved_and_greeting_is_shown(self):
        response = self.client.post(reverse("home"), {"name": "  Анна  "})
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Здравствуйте, Анна!")
        self.assertEqual(Visitor.objects.count(), 1)
        self.assertEqual(Visitor.objects.first().name, "Анна")

    def test_missing_name_field_is_rejected(self):
        response = self.client.post(reverse("home"), {})
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Пожалуйста, введите имя.")
        self.assertEqual(Visitor.objects.count(), 0)

    def test_empty_name_is_rejected(self):
        response = self.client.post(reverse("home"), {"name": "   "})
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Имя не может состоять только из пробелов.")
        self.assertEqual(Visitor.objects.count(), 0)

    def test_submit_button_and_csrf_token_are_present(self):
        response = self.client.get(reverse("home"))
        self.assertContains(response, "csrfmiddlewaretoken")
        self.assertContains(response, "Submit")

    def test_csrf_middleware_rejects_post_without_token(self):
        client = Client(enforce_csrf_checks=True)
        response = client.post(reverse("home"), {"name": "Анна"})
        self.assertEqual(response.status_code, 403)
        self.assertEqual(Visitor.objects.count(), 0)

    def test_csrf_middleware_accepts_post_with_token(self):
        client = Client(enforce_csrf_checks=True)
        page = client.get(reverse("home"))
        self.assertEqual(page.status_code, 200)
        csrf_cookie = page.cookies.get("csrftoken")
        self.assertIsNotNone(csrf_cookie)

        response = client.post(
            reverse("home"),
            {"name": "Мария", "csrfmiddlewaretoken": csrf_cookie.value},
        )
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Здравствуйте, Мария!")
        self.assertEqual(Visitor.objects.count(), 1)

from django.urls import path

from . import views

urlpatterns = [
    # Pages
    path("", views.index, name="index"),
    path("login/", views.login_page, name="login"),
    path("register/", views.register_page, name="register"),
    path("forgot-password/", views.forgot_page, name="forgot_password"),
    path("booking/", views.booking_page, name="booking"),

    # JSON API (used by script.js / booking page)
    path("api/register", views.api_register),
    path("api/login", views.api_login),
    path("api/logout", views.api_logout),
    path("api/bookings", views.api_bookings),
    path("api/forgot-password", views.api_forgot_password),
]

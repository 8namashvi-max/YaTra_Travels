import datetime
import json

from django.db import IntegrityError
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_POST

from .models import Booking, Traveller


# ---------------------------------------------------------------
# Pages (ensure_csrf_cookie lets script.js send the CSRF token)
# ---------------------------------------------------------------
@ensure_csrf_cookie
def index(request):
    return render(request, "index.html")


@ensure_csrf_cookie
def login_page(request):
    return render(request, "login.html")


@ensure_csrf_cookie
def register_page(request):
    return render(request, "register.html")


@ensure_csrf_cookie
def forgot_page(request):
    return render(request, "forgot_pass.html")


@ensure_csrf_cookie
def booking_page(request):
    return render(request, "booking.html")


# ---------------------------------------------------------------
# API helpers
# ---------------------------------------------------------------
def error(detail, status):
    # Same {"detail": ...} shape the old FastAPI backend used
    return JsonResponse({"detail": detail}, status=status)


def read_json(request):
    try:
        data = json.loads(request.body or b"{}")
    except ValueError:
        return None
    return data if isinstance(data, dict) else None


def text(data, key):
    return str(data.get(key, "")).strip()


# ---------------------------------------------------------------
# API
# ---------------------------------------------------------------
@require_POST
def api_register(request):
    data = read_json(request)
    if data is None:
        return error("Invalid request body.", 400)

    name = text(data, "name")
    email = text(data, "email").lower()
    phone = text(data, "phone")
    username = text(data, "username")
    password = str(data.get("password", ""))

    if not (name and email and phone and username and password):
        return error("Please fill in all fields.", 400)

    if Traveller.objects.filter(username__iexact=username).exists():
        return error("That username is already taken.", 400)
    if Traveller.objects.filter(email__iexact=email).exists():
        return error("An account with this email already exists.", 400)

    user = Traveller(fullname=name, email=email, phone=phone, username=username)
    user.set_password(password)
    try:
        user.save()
    except IntegrityError:
        return error("Username or email already exists.", 400)

    return JsonResponse({"message": "Registration successful"})


@require_POST
def api_login(request):
    data = read_json(request)
    if data is None:
        return error("Invalid request body.", 400)

    email = text(data, "email")
    username = text(data, "username")
    password = str(data.get("password", ""))

    user = Traveller.objects.filter(
        email__iexact=email, username__iexact=username
    ).first()

    if user is None:
        return error("Invalid email or username", 401)
    if not user.check_password(password):
        return error("Invalid username or password", 401)

    request.session["user_id"] = user.id  # server-side login

    return JsonResponse({
        "message": "Login successful",
        "user_id": user.id,
        "fullname": user.fullname,
        "username": user.username,
    })


@require_POST
def api_logout(request):
    request.session.flush()
    return JsonResponse({"message": "Logged out"})


@require_POST
def api_bookings(request):
    # The logged-in user comes from the session, not from the request body
    user = Traveller.objects.filter(pk=request.session.get("user_id")).first()
    if user is None:
        return error("Invalid user. Please login again.", 401)

    data = read_json(request)
    if data is None:
        return error("Invalid request body.", 400)

    try:
        travel_date = datetime.date.fromisoformat(text(data, "travel_date"))
        return_date = datetime.date.fromisoformat(text(data, "return_date"))
        price = float(data.get("price"))
        adults = int(data.get("adults", 1))
        children = int(data.get("children", 0))
    except (TypeError, ValueError):
        return error("Please check the dates, price and traveller counts.", 400)

    if return_date < travel_date:
        return error("Return date cannot be before the travel date.", 400)
    if adults < 1 or children < 0:
        return error("At least one adult is required.", 400)

    destination = text(data, "destination")
    if not destination:
        return error("Destination is missing.", 400)

    booking = Booking.objects.create(
        user=user,
        destination=destination,
        price=price,
        fullname=text(data, "fullname"),
        email=text(data, "email"),
        phone=text(data, "phone"),
        current_city=text(data, "current_city"),
        state=text(data, "state"),
        travel_date=travel_date,
        return_date=return_date,
        adults=adults,
        children=children,
        hotel_type=text(data, "hotel_type"),
        transport=text(data, "transport"),
        special_request=text(data, "special_request"),
    )

    return JsonResponse({
        "message": "Booking successful",
        "booking_id": booking.id,
        "destination": booking.destination,
        "price": price,
    })


@require_POST
def api_forgot_password(request):
    data = read_json(request)
    if data is None:
        return error("Invalid request body.", 400)

    email = text(data, "email")
    if not Traveller.objects.filter(email__iexact=email).exists():
        return error("No account found with this email address.", 404)

    return JsonResponse({"message": "Password reset request accepted."})

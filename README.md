# YaTra_Travels
YaTra Travels — A full-stack travel booking web application built with Django 5, Oracle Database, Bootstrap 5.3, and jQuery/AJAX. Features live destination search and price filtering, a localStorage wishlist, session-based authentication with CSRF protection, trip booking, and a Django Admin dashboard.
# ✈️ YaTra Travels — Full-Stack Travel Booking Web App

**YaTra Travels** is a full-stack travel discovery and trip booking web application built with **Django 5**, **Oracle Database** (via `python-oracledb`), **Bootstrap 5.3**, **jQuery 3.7**, and vanilla JavaScript. Visitors can browse 18 international destinations, filter by price in real time, save favorites, create an account, and book trips through a single-origin Django server.

---

## ✨ Key Features

- **Destination Discovery:** Browse 18 curated travel destinations (ranging from Vietnam at $449 to Iceland at $1,699) with a 4-slide hero image carousel.
- **Live Search & Price Filtering:** Instant client-side search and price range filtering powered by jQuery without page reloads.
- **Wishlist:** Save favorite destinations to the browser's `localStorage`.
- **User Authentication & Security:**
  - Account registration, login, logout, and email-existence check for password recovery.
  - Passwords hashed via Django's `make_password`.
  - Server-side session management and CSRF token protection (`X-CSRFToken`) on all AJAX/`fetch` POST requests.
- **End-to-End Trip Booking:** Pre-fills selected destination and price, validates dates and traveler counts on the server, and stores bookings in Oracle DB with an instant Booking ID confirmation.
- **Django Admin Panel:** Manage `Traveller` and `Booking` records at `/admin/` with search and filtering by destination, hotel type, and transport.

---

## 🏗️ Tech Stack

- **Backend:** Python 3.x, Django 5 (ORM, Sessions, CSRF Middleware, Admin)
- **Database:** Oracle Database XE (`oracledb` driver) / SQLite for local testing
- **Frontend:** HTML5, CSS3 (`style.css`), Bootstrap 5.3, jQuery 3.7, JavaScript (`script.js`)

---

## 🗄️ Database Models

Defined using Django ORM with a one-to-many relationship (`Traveller` → `Booking`):

- **`Traveller`:** `id`, `fullname`, `email` (unique), `phone`, `username` (unique), `password` (hashed), `created_at`
- **`Booking`:** `id`, `user` (FK to `Traveller`, cascade delete), `destination`, `price`, `fullname`, `email`, `phone`, `current_city`, `state`, `travel_date`, `return_date`, `adults`, `children`, `hotel_type`, `transport`, `special_request`, `created_at`

---

## 🔌 API Endpoints

All API routes accept and return JSON (with `{ "detail": "..." }` error responses):

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/register` | Registers a new traveller after checking unique username/email |
| `POST` | `/api/login` | Validates credentials and starts a Django session |
| `POST` | `/api/logout` | Clears the active user session |
| `POST` | `/api/bookings` | Validates trip details and saves a booking for the logged-in user |
| `POST` | `/api/forgot-password` | Verifies whether an account exists for the given email |

---

## 📁 Project Structure

```text
yatra_django/
├── manage.py
├── requirements.txt
├── yatra/                  # Project settings, root URLs, WSGI
├── travel/                 # Core app (models, views, URLs, admin, migrations)
├── templates/              # HTML templates (index, login, register, forgot_pass, booking)
└── static/                 # style.css and script.js

🚀 Installation & Setup
Prerequisites
Python 3.10+ installed
Oracle Database XE running locally (localhost:1521/XEPDB1 with a yatra database user configured in yatra/settings.py), or switch DATABASES in yatra/settings.py to Django's default SQLite backend for quick local testing.
Step-by-Step Guide
Clone the repository and navigate to the project folder:
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
cd <your-repo-name>
Create and activate a virtual environment:
python -m venv venv
Windows:
venv\Scripts\activate
macOS / Linux:
source venv/bin/activate
Install dependencies:
pip install -r requirements.txt
Apply database migrations:
python manage.py migrate
(Optional) Create an admin superuser:
python manage.py createsuperuser
Start the development server:
python manage.py runserver
Open the application in your browser:
Main Website: http://127.0.0.1:8000/
Admin Panel: http://127.0.0.1:8000/admin/

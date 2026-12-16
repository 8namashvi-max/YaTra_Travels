from django.contrib import admin

from .models import Booking, Traveller


@admin.register(Traveller)
class TravellerAdmin(admin.ModelAdmin):
    list_display = ("username", "fullname", "email", "phone", "created_at")
    search_fields = ("username", "fullname", "email")
    exclude = ("password",)


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ("id", "destination", "price", "fullname", "travel_date", "created_at")
    list_filter = ("destination", "hotel_type", "transport")
    search_fields = ("fullname", "email", "destination")

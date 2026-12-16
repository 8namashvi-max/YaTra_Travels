from django.contrib.auth.hashers import check_password, make_password
from django.db import models


class Traveller(models.Model):
    """Site user (replaces the old Oracle `users` table)."""

    fullname = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20)
    username = models.CharField(max_length=50, unique=True)
    password = models.CharField(max_length=128)  # stored hashed
    created_at = models.DateTimeField(auto_now_add=True)

    def set_password(self, raw):
        self.password = make_password(raw)

    def check_password(self, raw):
        return check_password(raw, self.password)

    def __str__(self):
        return self.username


class Booking(models.Model):
    """Trip booking (replaces the old Oracle `bookings` table)."""

    user = models.ForeignKey(Traveller, on_delete=models.CASCADE, related_name="bookings")
    destination = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    fullname = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    current_city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    travel_date = models.DateField()
    return_date = models.DateField()
    adults = models.PositiveIntegerField(default=1)
    children = models.PositiveIntegerField(default=0)
    hotel_type = models.CharField(max_length=50)
    transport = models.CharField(max_length=50)
    special_request = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-id"]

    def __str__(self):
        return f"#{self.pk} {self.destination} - {self.fullname}"

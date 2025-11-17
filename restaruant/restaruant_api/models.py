from django.db import models


# ---------------------------
# 1. Menu Items
# ---------------------------
class MenuItem(models.Model):
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    category = models.CharField(max_length=50)
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return self.name


# ---------------------------
# 2. Restaurant Tables
# ---------------------------
class Table(models.Model):
    table_number = models.IntegerField(unique=True)
    capacity = models.IntegerField()
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return f"Table {self.table_number}"


# ---------------------------
# 3. Reservations
# ---------------------------
class Reservation(models.Model):
    customer_name = models.CharField(max_length=100)
    table = models.ForeignKey(Table, on_delete=models.CASCADE)
    reservation_time = models.DateTimeField()
    status = models.CharField(max_length=20, default='booked')  
    # booked / cancelled

    def __str__(self):
        return f"Reservation for {self.customer_name}"


# ---------------------------
# 4. Inventory
# ---------------------------
class InventoryItem(models.Model):
    item_name = models.CharField(max_length=100)
    quantity = models.IntegerField()
    threshold = models.IntegerField(default=10)  # alert level

    def __str__(self):
        return self.item_name


# ---------------------------
# 5. Orders
# ---------------------------
class Order(models.Model):
    table = models.ForeignKey(Table, on_delete=models.CASCADE)
    items = models.ManyToManyField(MenuItem)
    total_price = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    status = models.CharField(max_length=20, default='pending')
    # pending / served / cancelled

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id} - Table {self.table.table_number}"

from rest_framework import serializers
from .models import MenuItem, Table, Reservation, InventoryItem, Order


# ---------------------------
# Menu Item Serializer
# ---------------------------
class MenuItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = MenuItem
        fields = '__all__'


# ---------------------------
# Table Serializer
# ---------------------------
class TableSerializer(serializers.ModelSerializer):
    class Meta:
        model = Table
        fields = '__all__'


# ---------------------------
# Reservation Serializer
# ---------------------------
class ReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = '__all__'


# ---------------------------
# Inventory Serializer
# ---------------------------
class InventorySerializer(serializers.ModelSerializer):
    class Meta:
        model = InventoryItem
        fields = '__all__'


# ---------------------------
# Order Serializer
# ---------------------------
class OrderSerializer(serializers.ModelSerializer):
    items = MenuItemSerializer(many=True, read_only=True)  # nested response
    item_ids = serializers.PrimaryKeyRelatedField(
        queryset=MenuItem.objects.all(),
        many=True,
        write_only=True
    )

    class Meta:
        model = Order
        fields = ['id', 'table', 'items', 'item_ids', 'total_price', 'status', 'created_at']

    def create(self, validated_data):
        item_ids = validated_data.pop('item_ids')
        order = Order.objects.create(**validated_data)
        order.items.set(item_ids)

        # Auto-calculate total price
        order.total_price = sum(item.price for item in item_ids)
        order.save()

        return order

from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import*
from .serializers import*
from django.db.models import Sum, Count
from django.utils.timezone import datetime


from .models import MenuItem, Table, Reservation, InventoryItem, Order
from .serializers import (
    MenuItemSerializer, TableSerializer, ReservationSerializer,
    InventorySerializer, OrderSerializer
)


# ---------------------------
# MENU APIS
# ---------------------------
class MenuListCreateView(generics.ListCreateAPIView):
    queryset = MenuItem.objects.all()
    serializer_class = MenuItemSerializer


class MenuDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = MenuItem.objects.all()
    serializer_class = MenuItemSerializer


# ---------------------------
# TABLE APIS
# ---------------------------
class TableListView(generics.ListAPIView):
    queryset = Table.objects.all()
    serializer_class = TableSerializer


class AvailableTablesView(APIView):
    def get(self, request):
        available_tables = Table.objects.filter(is_available=True)
        serializer = TableSerializer(available_tables, many=True)
        return Response(serializer.data)


# ---------------------------
# RESERVATION APIS
# ---------------------------
class ReservationCreateView(generics.CreateAPIView):
    queryset = Reservation.objects.all()
    serializer_class = ReservationSerializer


class ReservationListView(generics.ListAPIView):
    queryset = Reservation.objects.all()
    serializer_class = ReservationSerializer


# ---------------------------
# INVENTORY APIS
# ---------------------------
class InventoryListUpdateView(generics.ListCreateAPIView):
    queryset = InventoryItem.objects.all()
    serializer_class = InventorySerializer


class InventoryUpdateView(generics.RetrieveUpdateAPIView):
    queryset = InventoryItem.objects.all()
    serializer_class = InventorySerializer
    
    def update(self, request, *args, **kwargs):
        kwargs['partial'] = True   # <-- ALLOW PARTIAL UPDATE
        return super().update(request, *args, **kwargs)


# ---------------------------
# ORDER APIS
# ---------------------------
class OrderCreateView(APIView):
    def post(self, request):
        serializer = OrderSerializer(data=request.data)

        if serializer.is_valid():
            order = serializer.save()

            # AUTO UPDATE INVENTORY
            for item in order.items.all():
                inventory = InventoryItem.objects.filter(item_name=item.name).first()

                if inventory:
                    inventory.quantity -= 1
                    if inventory.quantity < 0:
                        inventory.quantity = 0
                    inventory.save()

            # UPDATE TABLE AVAILABILITY
            table = order.table
            table.is_available = False
            table.save()

            return Response(OrderSerializer(order).data, status=201)

        return Response(serializer.errors, status=400)


class OrderListView(generics.ListAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer


class UpdateOrderStatusView(APIView):
    def put(self, request, pk):
        try:
            order = Order.objects.get(pk=pk)
        except Order.DoesNotExist:
            return Response({"error": "Order not found"}, status=404)

        new_status = request.data.get("status")

        order.status = new_status
        order.save()

        # IF ORDER IS SERVED → FREE THE TABLE
        if new_status == "served":
            table = order.table
            table.is_available = True
            table.save()

        return Response({"message": "Status updated successfully"})



# ---------------------------------------
# 1. DAILY SALES REPORT
# ---------------------------------------
class DailySalesReport(APIView):
    def get(self, request):
        date_str = request.query_params.get("date")

        if date_str:
            try:
                date = datetime.strptime(date_str, "%Y-%m-%d").date()
            except:
                return Response({"error": "Invalid date format. Use YYYY-MM-DD."}, status=400)
        else:
            date = datetime.today().date()

        orders = Order.objects.filter(created_at__date=date)
        total_sales = orders.aggregate(total=Sum("total_price"))["total"] or 0

        return Response({
            "date": str(date),
            "total_orders": orders.count(),
            "total_sales": float(total_sales),
            "orders": [
                {
                    "order_id": o.id,
                    "table": o.table.table_number,
                    "total_price": float(o.total_price),
                    "status": o.status
                }
                for o in orders
            ]
        })
        

# ---------------------------------------
# 2. LOW STOCK INVENTORY REPORT
# ---------------------------------------
class LowStockReport(APIView):
    def get(self, request):
        low_items = InventoryItem.objects.filter(quantity__lt=models.F("threshold"))

        return Response({
            "low_stock_count": low_items.count(),
            "items": [
                {
                    "item_name": item.item_name,
                    "quantity": item.quantity,
                    "threshold": item.threshold
                }
                for item in low_items
            ]
        })


# ---------------------------------------
# 3. BEST SELLING MENU ITEMS REPORT
# ---------------------------------------
class BestSellingItemsReport(APIView):
    def get(self, request):
        # Count how many orders each item appears in
        data = (
            MenuItem.objects
            .annotate(order_count=Count("order"))
            .order_by("-order_count")
        )

        return Response({
            "best_selling": [
                {
                    "item_name": item.name,
                    "price": float(item.price),
                    "category": item.category,
                    "order_count": item.order_count
                }
                for item in data
            ]
        })

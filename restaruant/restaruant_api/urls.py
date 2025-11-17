from django.urls import path
from .views import (
    MenuListCreateView, MenuDetailView,
    TableListView, AvailableTablesView,
    ReservationCreateView, ReservationListView,
    InventoryListUpdateView, InventoryUpdateView,
    OrderCreateView, OrderListView, UpdateOrderStatusView, DailySalesReport,
    LowStockReport,
    BestSellingItemsReport
)

urlpatterns = [

    # MENU
    path('menu/', MenuListCreateView.as_view(), name='menu-list'),
    path('menu/<int:pk>/', MenuDetailView.as_view(), name='menu-detail'),

    # TABLES
    path('tables/', TableListView.as_view(), name='table-list'),
    path('tables/available/', AvailableTablesView.as_view(), name='available-tables'),

    # RESERVATIONS
    path('reservations/', ReservationListView.as_view(), name='reservation-list'),
    path('reservations/create/', ReservationCreateView.as_view(), name='reservation-create'),

    # INVENTORY
    path('inventory/', InventoryListUpdateView.as_view(), name='inventory-list'),
    path('inventory/<int:pk>/', InventoryUpdateView.as_view(), name='inventory-update'),

    # ORDERS
    path('orders/', OrderListView.as_view(), name='order-list'),
    path('orders/create/', OrderCreateView.as_view(), name='order-create'),
    path('orders/<int:pk>/status/', UpdateOrderStatusView.as_view(), name='order-status-update'),
     path('reports/daily-sales/', DailySalesReport.as_view(), name='daily-sales'),
    path('reports/low-stock/', LowStockReport.as_view(), name='low-stock'),
    path('reports/best-selling/', BestSellingItemsReport.as_view(), name='best-selling'),

]

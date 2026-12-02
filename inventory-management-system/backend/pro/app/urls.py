from django.urls import path

from .views import (
    ProductList,
    WarehouseList,
    SupplierList,
    ShipmentList,
    SaleList,
    OrderList,
)

urlpatterns = [
    path('products/', ProductList.as_view()),
    path('warehouses/', WarehouseList.as_view()),
    path('suppliers/', SupplierList.as_view()),
    path('shipments/', ShipmentList.as_view()),
    path('sales/', SaleList.as_view()),
    path('orders/', OrderList.as_view()),
]
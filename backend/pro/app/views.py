from rest_framework import generics

from .models import Product, Warehouse, Supplier, Shipment, Sale, Order

from .serializers import (
    ProductSerializer,
    WarehouseSerializer,
    SupplierSerializer,
    ShipmentSerializer,
    SaleSerializer,
    OrderSerializer
)

class ProductList(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


class WarehouseList(generics.ListAPIView):
    queryset = Warehouse.objects.all()
    serializer_class = WarehouseSerializer

    
class SupplierList(generics.ListAPIView):
    queryset = Supplier.objects.all()
    serializer_class = SupplierSerializer


class ShipmentList(generics.ListAPIView):
    queryset = Shipment.objects.all()
    serializer_class = ShipmentSerializer


class SaleList(generics.ListAPIView):
    queryset = Sale.objects.all()
    serializer_class = SaleSerializer


class OrderList(generics.ListAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
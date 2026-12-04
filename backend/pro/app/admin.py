from django.contrib import admin

from .models import (
    Product,
    Warehouse,
    Supplier,
    Shipment,
    Sale,
    Order
)

admin.site.register(Product)
admin.site.register(Warehouse)

admin.site.register(Supplier)
admin.site.register(Shipment)
admin.site.register(Sale)
admin.site.register(Order)
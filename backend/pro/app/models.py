from django.db import models


class Product(models.Model):
    product_id = models.CharField(max_length=10)
    product_name = models.CharField(max_length=100)
    category = models.CharField(max_length=50)
    price = models.FloatField()
    quantity = models.IntegerField()
    warehouse = models.CharField(max_length=100)
    status = models.CharField(max_length=50, default='Active')

    def __str__(self):
        return self.product_name


class Warehouse(models.Model):
    warehouse_id = models.CharField(max_length=10)
    warehouse_name = models.CharField(max_length=100)
    location = models.CharField(max_length=100)
    capacity = models.IntegerField()
    current_stock = models.IntegerField()

    def __str__(self):
        return self.warehouse_name


class Supplier(models.Model):
    supplier_id = models.CharField(max_length=10, unique=True)
    supplier_name = models.CharField(max_length=100)
    city = models.CharField(max_length=100, default='')
    state = models.CharField(max_length=50)

    def __str__(self):
        return self.supplier_name

class Shipment(models.Model):
    shipment_id = models.CharField(max_length=20)
    from_warehouse = models.CharField(max_length=100)
    to_warehouse = models.CharField(max_length=100)
    status = models.CharField(max_length=30)

    def __str__(self):
        return self.shipment_id


class Sale(models.Model):
    invoice_no = models.CharField(max_length=20)
    customer_name = models.CharField(max_length=100)
    product_name = models.CharField(max_length=100)
    quantity = models.IntegerField()

    def __str__(self):
        return self.invoice_no


class Order(models.Model):
    order_id = models.CharField(max_length=20)
    customer_name = models.CharField(max_length=100)
    product_name = models.CharField(max_length=100)
    order_status = models.CharField(max_length=30)

    def __str__(self):
        return self.order_id
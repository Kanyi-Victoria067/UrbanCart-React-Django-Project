from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):

    price = serializers.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    #Class Meta gives more info
    class Meta:
        model = Product
        fields = '__all__'

#API http methods:
    #1. POST- API is supposed to be creating new data in model
    #2. GET- It retrieves/ fetches data from model and sends it somewhere.
    #3. PUT- Allows it to replace whole existing data.
    #4. PATCH- Updates part of existing data.
    #5. DELETE- Removes your data.
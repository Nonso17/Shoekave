from rest_framework import serializers

from .models import (
    Product,
    ProductImage,
    ProductSize,
    Brand,
    Order,
    OrderItem,
)

NON_SIZED_BRANDS = {"beanies", "socks"}


def is_non_sized_brand(brand_name):
    return (brand_name or "").strip().lower() in NON_SIZED_BRANDS


# ============================================================
# PRODUCT IMAGE SERIALIZER
# ============================================================

class ProductImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = ProductImage
        fields = [
            "id",
            "image",
            "alt_text",
        ]

    def get_image(self, obj):
        if obj.image:
            try:
                return obj.image.url
            except Exception:
                return str(obj.image)
        return None


# ============================================================
# PRODUCT SIZE SERIALIZER
# ============================================================

class ProductSizeSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProductSize
        fields = [
            "id",
            "size",
            "stock",
        ]


# ============================================================
# PRODUCT SERIALIZER
# ============================================================

class ProductSerializer(serializers.ModelSerializer):

    images = ProductImageSerializer(
        many=True,
        read_only=True
    )

    sizes = ProductSizeSerializer(
        many=True,
        required=False
    )

    brand = serializers.CharField(
        required=False,
        allow_blank=True
    )

    available = serializers.SerializerMethodField()
    requires_size = serializers.SerializerMethodField()

    class Meta:
        model = Product

        fields = [
            "id",
            "name",
            "description",
            "brand",
            "price",
            "stock",
            "images",
            "sizes",
            "available",
            "requires_size",
            "created_at",
            "updated_at",
        ]

    def get_requires_size(self, obj):
        brand_name = obj.brand.name if obj.brand else ""
        return not is_non_sized_brand(brand_name)

    def get_available(self, obj):
        """
        Determine product availability using the already
        prefetched sizes when available, or general stock
        for non-sized products.
        """
        brand_name = obj.brand.name if obj.brand else ""
        if is_non_sized_brand(brand_name):
            return (obj.stock or 0) > 0
        sizes = list(obj.sizes.all())
        if sizes:
            return any(size.stock > 0 for size in sizes)
        return (obj.stock or 0) > 0

    def to_representation(self, instance):
        rep = super().to_representation(instance)

        brand_name = instance.brand.name if instance.brand else ""
        rep["brand"] = brand_name

        if is_non_sized_brand(brand_name):
            rep["stock"] = instance.stock or 0
            rep["sizes"] = []
        else:
            sizes = list(instance.sizes.all())
            if sizes:
                rep["stock"] = sum(size.stock for size in sizes)
            else:
                rep["stock"] = instance.stock or 0

        return rep

    def create(self, validated_data):

        sizes_data = validated_data.pop(
            "sizes",
            []
        )

        brand_name = (
            validated_data.pop(
                "brand",
                "General"
            ).strip()
            or "General"
        )

        # Get or create brand
        brand_obj, _ = Brand.objects.get_or_create(
            name=brand_name
        )

        validated_data["brand"] = brand_obj

        if is_non_sized_brand(brand_name):
            # Non-sized products (Beanies, Socks) use general stock only
            general_stock = validated_data.get("stock", 0) or 0
            validated_data["stock"] = max(0, int(general_stock))
            return Product.objects.create(**validated_data)

        # Create sized shoe product
        product = Product.objects.create(
            **validated_data
        )

        # Create sizes 40-46
        total_stock = 0

        sizes_dict = {
            item.get("size"): item.get("stock", 0)
            for item in sizes_data
            if "size" in item
        }

        for size_val in range(40, 47):

            stock_qty = sizes_dict.get(
                size_val,
                0
            )

            ProductSize.objects.create(
                product=product,
                size=size_val,
                stock=stock_qty
            )

            total_stock += stock_qty

        # Store total stock on product
        product.stock = total_stock
        product.save()

        return product

    def update(
        self,
        instance,
        validated_data
    ):

        sizes_data = validated_data.pop(
            "sizes",
            None
        )

        brand_name = validated_data.pop(
            "brand",
            None
        )

        # Update brand
        if brand_name is not None:

            brand_name = (
                brand_name.strip()
                or "General"
            )

            brand_obj, _ = Brand.objects.get_or_create(
                name=brand_name
            )

            instance.brand = brand_obj

        # Update normal product fields
        for attr, value in validated_data.items():
            setattr(
                instance,
                attr,
                value
            )

        effective_brand = instance.brand.name if instance.brand else ""

        if is_non_sized_brand(effective_brand):
            # Remove any stale size records if switched from a shoe brand
            if instance.sizes.exists():
                instance.sizes.all().delete()
            if "stock" in validated_data:
                instance.stock = max(0, int(validated_data["stock"] or 0))
        elif sizes_data is not None:
            total_stock = 0
            sizes_dict = {
                item.get("size"): item.get("stock", 0)
                for item in sizes_data
                if item.get("size") in range(40, 47)
            }

            for size_val in range(40, 47):
                if size_val in sizes_dict or not instance.sizes.filter(size=size_val).exists():
                    stock_qty = sizes_dict.get(size_val, 0)
                    ProductSize.objects.update_or_create(
                        product=instance,
                        size=size_val,
                        defaults={"stock": stock_qty},
                    )

            for ps in instance.sizes.all():
                total_stock += ps.stock

            instance.stock = total_stock

        instance.save()

        return instance


# ============================================================
# ORDER ITEM SERIALIZER
# ============================================================

class OrderItemSerializer(
    serializers.ModelSerializer
):

    product_name = serializers.CharField(
        source="product.name",
        read_only=True
    )

    product_image = serializers.SerializerMethodField()

    class Meta:
        model = OrderItem

        fields = (
            "id",
            "product",
            "product_name",
            "product_image",
            "size",
            "quantity",
            "price",
        )

    def get_product_image(self, obj):

        if hasattr(obj, "product") and obj.product:
            images = list(obj.product.images.all())
            if images and images[0].image:
                try:
                    return images[0].image.url
                except Exception:
                    return str(images[0].image)

        return None


# ============================================================
# ORDER SERIALIZER
# ============================================================

class OrderSerializer(
    serializers.ModelSerializer
):

    items = OrderItemSerializer(
        many=True
    )

    user_email = serializers.CharField(
        source="user.email",
        read_only=True
    )

    user_name = serializers.SerializerMethodField()

    class Meta:
        model = Order

        fields = (
            "id",
            "user_email",
            "user_name",
            "total_amount",
            "shipping_address",
            "phone_number",
            "city",
            "payment_method",
            "status",
            "created_at",
            "items",
        )

    def get_user_name(self, obj):

        if not obj.user:
            return ""

        name = (
            f"{obj.user.first_name} "
            f"{obj.user.last_name}"
        ).strip()

        return (
            name
            if name
            else obj.user.email
        )

    def validate(self, attrs):
        items = attrs.get("items", [])
        if not items:
            raise serializers.ValidationError({"items": "Order must contain at least one item."})

        for item in items:
            product = item.get("product")
            size = item.get("size")
            quantity = item.get("quantity", 1)
            brand_name = product.brand.name if product and product.brand else ""

            if is_non_sized_brand(brand_name):
                if (product.stock or 0) < quantity:
                    raise serializers.ValidationError(
                        {"items": f"Insufficient stock for {product.name}."}
                    )
            else:
                if size is None:
                    raise serializers.ValidationError(
                        {"items": f"Size is required for {product.name}."}
                    )
                try:
                    ps = ProductSize.objects.get(product=product, size=size)
                except ProductSize.DoesNotExist:
                    raise serializers.ValidationError(
                        {"items": f"Selected size {size} is unavailable for {product.name}."}
                    )
                if ps.stock < quantity:
                    raise serializers.ValidationError(
                        {"items": f"Insufficient stock for {product.name} (Size {size})."}
                    )
        return attrs

    def create(self, validated_data):

        items_data = validated_data.pop(
            "items"
        )

        user = self.context[
            "request"
        ].user

        order = Order.objects.create(
            user=user,
            **validated_data
        )

        for item in items_data:

            OrderItem.objects.create(
                order=order,
                **item
            )

        return order
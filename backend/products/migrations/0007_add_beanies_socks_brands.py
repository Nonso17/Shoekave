from django.db import migrations


def add_beanies_and_socks_brands(apps, schema_editor):
    Brand = apps.get_model("products", "Brand")
    for name in ("Beanies", "Socks"):
        Brand.objects.get_or_create(name=name)


def remove_beanies_and_socks_brands(apps, schema_editor):
    Brand = apps.get_model("products", "Brand")
    Brand.objects.filter(name__in=("Beanies", "Socks")).delete()


class Migration(migrations.Migration):

    dependencies = [
        ("products", "0006_alter_productimage_image"),
    ]

    operations = [
        migrations.RunPython(
            add_beanies_and_socks_brands,
            remove_beanies_and_socks_brands,
        ),
    ]

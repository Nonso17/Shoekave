from django.db import migrations


def add_beanies_and_socks(apps, schema_editor):
    Category = apps.get_model("products", "Category")
    for name in ("Beanies", "Socks"):
        Category.objects.get_or_create(name=name)


def remove_beanies_and_socks(apps, schema_editor):
    Category = apps.get_model("products", "Category")
    Category.objects.filter(name__in=("Beanies", "Socks")).delete()


class Migration(migrations.Migration):

    dependencies = [
        ("products", "0006_alter_productimage_image"),
    ]

    operations = [
        migrations.RunPython(add_beanies_and_socks, remove_beanies_and_socks),
    ]

from django.contrib import admin

# Register your models here.
from .models import Comment, HazardPoint

admin.site.register(HazardPoint)
admin.site.register(Comment)


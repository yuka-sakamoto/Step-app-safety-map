from django.conf import settings
from django.db import models

# Create your models here.
class HazardPoint(models.Model):
    class Category(models.TextChoices):
        TRAFFIC = "traffic","交通"
        SUSPICIOUS = "suspicious","不審者"
        OTHER = "other","その他"

    class Severity(models.TextChoices):
        LOW ="low","低"
        MEDIUM ="medium","中"
        HIGH ="high","高"

    title = models.CharField("タイトル",max_length=100)
    description = models.TextField("詳細",blank=True)
    latitude = models.FloatField("緯度")
    longitude = models.FloatField("経度")
    category = models.CharField("カテゴリ",max_length=20,choices=Category.choices)
    severity = models.CharField("危険度",max_length=10,choices=Severity.choices)
    school = models.ForeignKey(
        "accounts.School",on_delete=models.PROTECT,related_name="hazard_points"
    )
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="hazard_points",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class Comment(models.Model):
    hazard_point = models.ForeignKey(
        HazardPoint,on_delete=models.CASCADE,related_name="comments"
    )
    user =models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.PROTECT,related_name="comments"
    )
    content = models.TextField("コメント本文")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ["created_at"]

    def __str__(self):
        return f"{self.user} on {self.hazard_point}"
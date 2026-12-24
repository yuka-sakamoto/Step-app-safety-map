from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils.crypto import get_random_string

# Create your models here.
class School(models.Model):
    name = models.CharField("学校名",max_length=100)
    latitude = models.FloatField("初期表示の緯度")
    longitude = models.FloatField("初期表示の軽度")
    invite_code = models.CharField(
        "招待コード", max_length=20, unique=True, null=True, blank=True
    )
    
    def save(self, *args, **kwargs):
        if not self.invite_code:
            self.invite_code = get_random_string(
                8, allowed_chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
            )
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.name
    
class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = "admin","管理者"
        VIEWER = "viewer","閲覧者"
        
    username = models.CharField("表示名",max_length=150)
    email = models.EmailField("メールアドレス",unique=True)
    school = models.ForeignKey(
        School,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name="users",
    )
    role = models.CharField(
        "権限",max_length=10,choices=Role.choices,default=Role.VIEWER
    )
    
    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]
    
    def __str__(self):
        return self.email
from django.contrib.auth import password_validation
from rest_framework import serializers

from .models import School, User

class SchoolSerializer(serializers.ModelSerializer):
    class Meta:
        model = School
        fields = ("id", "name", "latitude", "longitude")

class UserSerializer(serializers.ModelSerializer):
    school= SchoolSerializer(read_only=True)
    
    class Meta:
        model = User
        fields = ("id", "username", "email", "role", "school")
        
class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    
class UserSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "username")

class UserManageSerializer(serializers.ModelSerializer):
    """U-01 一覧・　U-02　権限変更用（変更できるのはroleのみ）"""
    
    class Meta:
        model = User
        fields = ("id", "username", "email", "role")
        read_only_fields = ("id", "username", "email")
        
class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    invite_code = serializers.CharField(write_only=True)

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("このメールアドレスは既に登録されています。")
        return value

    def validate_password(self, value):
        password_validation.validate_password(value)
        return value

    def validate(self, attrs):
        code = attrs.pop("invite_code").strip().upper()
        school = School.objects.filter(invite_code=code).first()
        if school is None:
            raise serializers.ValidationError(
                {"invite_code": "招待コードが正しくありません。"}
            )
        attrs["school"] = school
        return attrs


class ProfileUpdateSerializer(serializers.ModelSerializer):
    """マイページ用(変更できるのは表示名だけ)"""

    class Meta:
        model = User
        fields = ("username",)
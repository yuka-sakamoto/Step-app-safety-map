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
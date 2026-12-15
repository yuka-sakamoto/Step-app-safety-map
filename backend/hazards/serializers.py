from rest_framework import serializers

from accounts.serializers import UserSummarySerializer

from .models import Comment, HazardPoint

class CommentSerializer(serializers.ModelSerializer):
    user = UserSummarySerializer(read_only=True)

    class Meta:
        model = Comment
        fields = ("id", "content", "user", "created_at", "updated_at")

class HazardListSerializer(serializers.ModelSerializer):
    """H-01 一覧用（地図のマーカー表示）"""

    class Meta:
        model = HazardPoint
        fields = ("id", "title", "latitude", "longitude", "category", "severity")

class HazardDetailSerializer(serializers.ModelSerializer):
    """H-02 詳細・H-03 登録・H-04 更新用"""

    latitude = serializers.FloatField(min_value=-90, max_value=90)
    longitude = serializers.FloatField(min_value=-180, max_value=180)
    created_by = UserSummarySerializer(read_only=True)
    comments = CommentSerializer(many=True, read_only=True)

    class Meta:
        model = HazardPoint
        fields = (
            "id",
            "title",
            "description",
            "latitude",
            "longitude",
            "category",
            "severity",
            "created_at",
            "updated_at",
            "created_by",
            "comments",
        )
        read_only_fields = ("created_at", "updated_at")
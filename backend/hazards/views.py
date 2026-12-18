from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from accounts.permissions import IsAdminOrReadOnly, IsAuthorOrAdmin, IsSchoolMember

from .models import Comment, HazardPoint
from .serializers import (
    CommentSerializer,
    HazardDetailSerializer,
    HazardListSerializer,
)


class HazardViewSet(viewsets.ModelViewSet):
    """H-01〜H-05 危険箇所、C-02　コメント投稿"""

    permission_classes = [IsAdminOrReadOnly]
    http_method_names = ["get", "post", "patch", "delete", "head", "options"]

    def get_queryset(self):
        return (
            HazardPoint.objects.filter(school=self.request.user.school)
            .select_related("created_by")
            .prefetch_related("comments__user")
            .order_by("-created_at")
        )

    def get_serializer_class(self):
        if self.action == "list":
            return HazardListSerializer
        return HazardDetailSerializer

    def perform_create(self, serializer):
        serializer.save(
            school=self.request.user.school,
            created_by=self.request.user,
        )
    
    @action(
        detail=True,
        methods=["post"],
        url_path="comments",
        permission_classes=[IsSchoolMember],
    )
    def comments(self, request, pk=None):
        """C-02　コメント投稿（管理者・閲覧者どちらも可）"""
        hazard = self.get_object()
        serializer = CommentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(hazard_point=hazard, user=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class CommentViewSet(
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """C-03　コメント更新、C-04 コメント削除"""

    serializer_class = CommentSerializer
    permission_classes = [IsSchoolMember, IsAuthorOrAdmin]
    http_method_names = ["patch", "delete", "head", "options"]

    def get_queryset(self):
        return Comment.objects.filter(
            hazard_point__school=self.request.user.school
        ).select_related("user")
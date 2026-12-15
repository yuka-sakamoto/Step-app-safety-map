from rest_framework import viewsets

from accounts.permissions import IsAdminOrReadOnly

from .models import HazardPoint
from .serializers import HazardDetailSerializer, HazardListSerializer


class HazardViewSet(viewsets.ModelViewSet):
    """H-01〜H-05 危険箇所"""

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
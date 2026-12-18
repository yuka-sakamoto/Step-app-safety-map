from rest_framework.routers import SimpleRouter

from .views import CommentViewSet, HazardViewSet

router = SimpleRouter()
router.register("hazards", HazardViewSet, basename="hazard")
router.register("comments", CommentViewSet, basename="comment")

urlpatterns = router.urls
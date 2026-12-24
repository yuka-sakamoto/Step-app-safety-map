from django.urls import path
from rest_framework.routers import SimpleRouter

from .views import CsrfView, LoginView, LogoutView, MeView, RegisterView, UserViewSet

router = SimpleRouter()
router.register("users", UserViewSet, basename="user")

urlpatterns = [
    path("auth/csrf/", CsrfView.as_view()),
    path("auth/login/", LoginView.as_view()),
    path("auth/logout", LogoutView.as_view()),
    path("auth/register/", RegisterView.as_view()),
    path("me/", MeView.as_view()),
] + router.urls
from rest_framework.permissions import SAFE_METHODS, BasePermission

class IsAdminOrReadOnly(BasePermission):
    """ログイン済み・学校設定済みなら閲覧可、書き込みは管理者のみ"""
    
    def has_permission(self, request, view):
        user = request.user
        if not (user and user.is_authenticated and user.school_id):
            return False
        if request.method in SAFE_METHODS:
            return True
        return user.role == "admin"
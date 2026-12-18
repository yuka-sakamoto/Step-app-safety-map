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
    
class IsSchoolMember(BasePermission):
    """学校が設定されたログインユーザーなら可（管理者・閲覧者どちらも）"""
    
    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and user.school_id)


class IsAuthorOrAdmin(BasePermission):
    """コメントの投稿者本人、または管理者のみ"""
    
    def has_object_permission(self, request, view, obj):
        user = request.user
        return obj.user_id == user.id or user.role == "admin"


class IsSchoolAdmin(BasePermission):
    """学校が設定された管理者のみ"""

    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and user.school_id
            and user.role == "admin"
        )

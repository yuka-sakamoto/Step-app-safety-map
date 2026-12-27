import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

// ログインしていなければログイン/loginに移動させる
export default function RequireAuth() {
  const { user, loading } = useAuth();

  if (loading) return <p>読み込み中...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

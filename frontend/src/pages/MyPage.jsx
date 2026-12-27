import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function MyPage() {
  const { user } = useAuth();

  return (
    <div>
      <h2>マイページ</h2>
      <p>なまえ: {user.username}</p>
      <p>メールアドレス: {user.email}</p>
      <p>けんげん: {user.role === "admin" ? "管理者" : "閲覧者"}</p>
      <p>学校: {user.school?.name ?? "未設定"}</p>
      <p>
        <Link to="/">トップにもどる</Link>
      </p>
    </div>
  );
}

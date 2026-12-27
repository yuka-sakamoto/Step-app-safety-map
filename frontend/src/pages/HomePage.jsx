import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div>
      <p>こんにちは、{user.username}さん</p>
      <p>
        <Link to="/mypage">マイページ</Link>
      </p>
    </div>
  );
}

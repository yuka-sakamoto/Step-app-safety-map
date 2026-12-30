import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import { ROLE_LABEL } from "../constants/user";
import mystyles from "./MyPage.module.css";
import styles from "./AuthPage.module.css";

export default function MyPage() {
  const { user, setUser } = useAuth();
  const [userName, setUserName] = useState(user.username);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const res = await api("/api/me/", {
      method: "PATCH",
      body: { username: userName },
    });

    if (res.ok) {
      setUser(res.data);
      setMessage("変更しました");
    } else if (res.data) {
      setError(Object.values(res.data).flat().join(""));
    } else {
      setError("変更できませんでした");
    }
  };

  return (
    <div>
      <h2>マイページ</h2>

      <form onSubmit={handleSubmit}>
        <div className={styles.field}>
          <input
            className={styles.input}
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
        </div>
        <button className={mystyles.btnPrimary} type="submit">
          変更する
        </button>
      </form>
      {message && <p>{message}</p>}
      {error && <p>{error}</p>}

      <p>メールアドレス: {user.email}</p>
      <p>けんげん: {ROLE_LABEL[user.role]}</p>
      <p>学校: {user.school?.name ?? "未設定"}</p>

      {user.role === "admin" && (
        <p>
          <Link
            to="/admin/edit"
            className={`${mystyles.btnPrimary} ${mystyles.btnMargin}`}
          >
            地点登録ページ
          </Link>
        </p>
      )}
      <p>
        <Link to="/" className={mystyles.btnPrimary}>
          トップにもどる
        </Link>
      </p>
    </div>
  );
}

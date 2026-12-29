import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import styles from "./AuthPage.module.css";
import { api } from "../api/client";

export default function RegisterPage() {
  const { user, loading, setUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [userName, setUserName] = useState("");

  if (loading) return null;
  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const res = await api("/api/auth/register/", {
      method: "POST",
      body: { username: userName, email, password, invite_code: inviteCode },
    });

    if (res.ok) {
      setUser(res.data);
    } else if (res.data) {
      setError(Object.values(res.data).flat().join(" "));
    } else {
      setError("登録できませんでした");
    }
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        ローカル
        <br />
        あんぜん
        <br />
        マップ
      </h1>
      <form onSubmit={handleSubmit}>
        <div className={styles.field}>
          <input
            className={styles.input}
            type="text"
            placeholder="サイト内で表示する名前"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
        </div>
        <div className={styles.field}>
          <input
            className={styles.input}
            type="email"
            placeholder="メールアドレス"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className={styles.field}>
          <input
            className={styles.input}
            type="password"
            placeholder="パスワード (6文字以上英数字)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className={styles.field}>
          <input
            className={styles.input}
            type="text"
            placeholder="招待コードを入力"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value)}
            required
          />
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button className={styles.button} type="submit">
          はじめる
        </button>
      </form>
      <Link className={styles.link} to="/login">
        ログインにもどる
      </Link>
    </div>
  );
}

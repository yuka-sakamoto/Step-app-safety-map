import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import styles from "./AuthPage.module.css";

export default function LoginPage() {
  const { user, loading, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (loading) return null;
  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const res = await login(email, password);
    if (res.status === 0) {
      setError(
        "サーバーにつながりません。時間をおいて、もう一度お試しください。",
      );
    } else {
      setError(res.data?.detail || "ログインできませんでした");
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
            placeholder="パスワード"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button className={styles.button} type="submit">
          ログイン
        </button>
      </form>
      <Link className={styles.link} to="/register">
        しんきとうろくする
      </Link>
    </div>
  );
}

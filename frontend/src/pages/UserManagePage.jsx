import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import { ROLE_LABEL } from "../constants/user";
import styles from "./UserManagePage.module.css";

export default function UserManagePage() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState(""); // 入力欄の中身
  const [query, setQuery] = useState(""); // 検索を実行したキーワード
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const res = await api(`/api/users/?search=${encodeURIComponent(query)}`);
      if (res.ok) {
        setUsers(res.data);
        setError("");
      } else {
        setError("ユーザーを取得できませんでした");
      }
      setLoading(false);
    };
    load();
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    setMessage("");
    setQuery(keyword.trim());
  };

  const handleRoleChange = async (target) => {
    const newRole = target.role === "admin" ? "viewer" : "admin";
    const ok = window.confirm(
      `${target.username}さんを「${ROLE_LABEL[newRole]}」にしますか?`,
    );
    if (!ok) return;

    setError("");
    setMessage("");
    const res = await api(`/api/users/${target.id}/`, {
      method: "PATCH",
      body: { role: newRole },
    });
    if (res.ok) {
      setUsers(users.map((u) => (u.id === res.data.id ? res.data : u)));
      setMessage(
        `${res.data.username}さんを「${ROLE_LABEL[res.data.role]}」にしました`,
      );
    } else {
      setError(
        res.data?.detail || res.data?.role?.[0] || "変更できませんでした",
      );
    }
  };

  return (
    <div>
      <p>
        <Link to="/admin/edit" className={styles.btnPrimary}>
          地点の登録・編集にもどる
        </Link>
      </p>
      <h2>ユーザー管理</h2>

      <form className={styles.search} onSubmit={handleSearch}>
        <input
          className={styles.input}
          placeholder="ユーザー名・メールアドレスで検索"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button className={styles.searchButton} type="submit">
          検索
        </button>
      </form>

      {message && <p className={styles.message}>{message}</p>}
      {error && <p className={styles.error}>{error}</p>}

      {loading ? (
        <p>読み込み中...</p>
      ) : users.length === 0 ? (
        <p>該当するユーザーがいません</p>
      ) : (
        <ul className={styles.list}>
          {users.map((u) => (
            <li key={u.id} className={styles.item}>
              <div className={styles.info}>
                <p className={styles.name}>{u.username}</p>
                <p className={styles.email}>{u.email}</p>
                <p className={styles.role}>{ROLE_LABEL[u.role]}</p>
              </div>
              {u.id === me.id ? (
                <span className={styles.self}>あなた</span>
              ) : (
                <button
                  className={styles.roleButton}
                  onClick={() => handleRoleChange(u)}
                >
                  {u.role === "admin" ? "閲覧者にする" : "管理者にする"}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

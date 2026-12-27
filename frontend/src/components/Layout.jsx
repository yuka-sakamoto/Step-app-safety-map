import { Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import styles from "./Layout.module.css";

export default function Layout() {
  const { logout } = useAuth();

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        ローカル
        <br />
        あんぜん
        <br />
        マップ
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <button className={styles.logout} onClick={logout}>
          ログアウトする
        </button>
      </footer>
    </div>
  );
}

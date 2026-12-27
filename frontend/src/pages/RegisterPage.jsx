import { Link } from "react-router-dom";
import styles from "./AuthPage.module.css";

export default function RegisterPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        ローカル
        <br />
        あんぜん
        <br />
        マップ
      </h1>
      <p>新規登録(準備中)</p>
      <Link className={styles.link} to="/login">
        ログインにもどる
      </Link>
    </div>
  );
}

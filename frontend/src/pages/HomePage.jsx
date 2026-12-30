import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import HazardMap from "../components/HazardMap";
import { CATEGORY } from "../constants/hazard";
import styles from "./HomePage.module.css";
import HazardDetail from "../components/HazardDetail";

export default function HomePage() {
  const { user } = useAuth();
  const [hazards, setHazards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await api("/api/hazards/");
      if (res.ok) {
        setHazards(res.data);
      } else {
        setError("危険箇所を取得できませんでした");
      }
      setLoading(false);
    };
    load();
  }, []);

  if (!user.school) {
    return <p>学校が設定されていません。管理者に連絡してください。</p>;
  }

  const center = [user.school.latitude, user.school.longitude];

  return (
    <div>
      <p>
        <Link to="/mypage" className={styles.btnPrimary}>
          マイページ
        </Link>
      </p>

      {error && <p className={styles.error}>{error}</p>}
      {loading ? (
        <p>読み込み中...</p>
      ) : (
        <HazardMap
          center={center}
          hazards={hazards}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      )}

      <ul className={styles.legend}>
        {Object.entries(CATEGORY).map(([key, { label, color }]) => (
          <li key={key}>
            <span className={styles.dot} style={{ background: color }} />
            {label}
          </li>
        ))}
      </ul>
      <p>危険度は　1~3 の数字で表示します（3が最も危険）</p>
      {selectedId && (
        <HazardDetail
          key={selectedId}
          hazardId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}

      {user.role === "admin" && (
        <p class="btn--primary">
          <Link to="/admin/edit" className={styles.btnPrimary}>
            地点登録ページ
          </Link>
        </p>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import HazardForm from "../components/HazardForm";
import HazardMap from "../components/HazardMap";
import { CATEGORY } from "../constants/hazard";
import styles from "./AdminEditPage.module.css";

// DRFのエラー({"title": ["この項目は空にできません。"]} など)を、1つの文章にする
function formatErrors(data) {
  if (!data) return "保存できませんでした";
  return Object.values(data).flat().join(" ");
}

export default function AdminEditPage() {
  const { user } = useAuth();
  const [hazards, setHazards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [target, setTarget] = useState(null); // null / 新規 / 編集
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      const res = await api("/api/hazards/");
      if (res.ok) setHazards(res.data);
      setLoading(false);
    };
    load();
  }, []);

  if (!user.school) {
    return <p>学校が設定されていません。</p>;
  }

  const center = [user.school.latitude, user.school.longitude];

  const handleMapClick = (latitude, longitude) => {
    setError("");
    setMessage("");
    setTarget({ type: "new", latitude, longitude });
  };

  const handleSelect = async (id) => {
    setError("");
    setMessage("");
    const res = await api(`/api/hazards/${id}/`);
    if (res.ok) {
      setTarget({ type: "edit", hazard: res.data });
    } else {
      setError("詳細を取得できませんでした");
    }
  };

  const handleSubmit = async (values) => {
    setError("");
    if (target.type === "new") {
      const res = await api("/api/hazards/", {
        method: "POST",
        body: {
          ...values,
          latitude: target.latitude,
          longitude: target.longitude,
        },
      });
      if (res.ok) {
        setHazards([res.data, ...hazards]);
        setTarget(null);
        setMessage("登録しました");
      } else {
        setError(formatErrors(res.data));
      }
    } else {
      const res = await api(`/api/hazards/${target.hazard.id}/`, {
        method: "PATCH",
        body: values,
      });
      if (res.ok) {
        setHazards(hazards.map((h) => (h.id === res.data.id ? res.data : h)));
        setTarget(null);
        setMessage("更新しました");
      } else {
        setError(formatErrors(res.data));
      }
    }
  };

  const handleDelete = async () => {
    if (
      !window.confirm("この危険箇所を削除しますか?コメントも一緒に消えます。")
    ) {
      return;
    }
    const id = target.hazard.id;
    const res = await api(`/api/hazards/${id}/`, { method: "DELETE" });
    if (res.ok) {
      setHazards(hazards.filter((h) => h.id !== id));
      setTarget(null);
      setMessage("削除しました");
    } else {
      setError("削除できませんでした");
    }
  };

  const initial =
    target?.type === "edit"
      ? {
          title: target.hazard.title,
          description: target.hazard.description,
          category: target.hazard.category,
          severity: target.hazard.severity,
        }
      : { title: "", description: "", category: "traffic", severity: "low" };

  return (
    <div>
      <p>
        <Link to="/" className={styles.btnPrimary}>
          トップページ
        </Link>
      </p>

      <h2>地点の登録・編集</h2>
      <p>
        登録したい場所を、地図でタップしてください。すでにある印をタップすると、編集と削除ができます。
      </p>

      {message && <p className={styles.message}>{message}</p>}

      {loading ? (
        <p>読み込み中...</p>
      ) : (
        <HazardMap
          center={center}
          hazards={hazards}
          selectedId={target?.type === "edit" ? target.hazard.id : null}
          onSelect={handleSelect}
          onMapClick={handleMapClick}
          pickedPosition={
            target?.type === "new" ? [target.latitude, target.longitude] : null
          }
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

      {target && (
        <HazardForm
          key={target.type === "new" ? "new" : target.hazard.id}
          initial={initial}
          isEdit={target.type === "edit"}
          error={error}
          onSubmit={handleSubmit}
          onDelete={handleDelete}
          onCancel={() => setTarget(null)}
        />
      )}
      {!target && error && <p className={styles.error}>{error}</p>}
      <p>
        <Link to="/admin/users" className={styles.btnPrimary}>
          ユーザー管理
        </Link>
      </p>
    </div>
  );
}

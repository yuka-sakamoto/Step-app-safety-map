import { useEffect, useState } from "react";
import { api } from "../api/client";
import { CATEGORY, SEVERITY_LEVEL, formatDate } from "../constants/hazard";
import CommentItem from "./CommentItem";
import styles from "./HazardDetail.module.css";

export default function HazardDetail({ hazardId, onClose }) {
  const [hazard, setHazard] = useState(null);
  const [error, setError] = useState("");
  const [content, setContent] = useState("");
  const [commentError, setCommentError] = useState("");

  useEffect(() => {
    const load = async () => {
      const res = await api(`/api/hazards/${hazardId}/`);
      if (res.ok) {
        setHazard(res.data);
      } else {
        setError("詳細を取得できませんでした");
      }
    };
    load();
  }, [hazardId]);

  const handlePost = async (e) => {
    e.preventDefault();
    setCommentError("");
    const res = await api(`/api/hazards/${hazardId}/comments/`, {
      method: "POST",
      body: { content },
    });
    if (res.ok) {
      setHazard({ ...hazard, comments: [...hazard.comments, res.data] });
      setContent("");
    } else {
      setCommentError(res.data?.content?.[0] || "投稿できませんでした");
    }
  };

  const handleUpdated = (updated) => {
    setHazard({
      ...hazard,
      comments: hazard.comments.map((c) => (c.id === updated.id ? updated : c)),
    });
  };

  const handleDeleted = (id) => {
    setHazard({
      ...hazard,
      comments: hazard.comments.filter((c) => c.id !== id),
    });
  };

  return (
    <section className={styles.panel}>
      <button className={styles.close} onClick={onClose}>
        とじる
      </button>

      {error && <p className={styles.error}>{error}</p>}
      {!hazard && !error && <p>読み込み中...</p>}

      {hazard && (
        <>
          <h2 className={styles.title}>{hazard.title}</h2>
          <p>
            {CATEGORY[hazard.category].label} / 危険度:{" "}
            {SEVERITY_LEVEL[hazard.severity]}
          </p>
          {hazard.description && (
            <p className={styles.description}>{hazard.description}</p>
          )}
          <p className={styles.meta}>
            登録: {hazard.created_by.username}({formatDate(hazard.created_at)})
          </p>

          <h3>コメント</h3>
          {hazard.comments.length === 0 ? (
            <p>まだコメントはありません</p>
          ) : (
            <ul className={styles.comments}>
              {hazard.comments.map((c) => (
                <CommentItem
                  key={c.id}
                  comment={c}
                  onUpdated={handleUpdated}
                  onDeleted={handleDeleted}
                />
              ))}
            </ul>
          )}

          <form onSubmit={handlePost}>
            <textarea
              className={styles.textarea}
              placeholder="コメントを書く"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            {commentError && <p className={styles.error}>{commentError}</p>}
            <button className={styles.submit} type="submit">
              投稿する
            </button>
          </form>
        </>
      )}
    </section>
  );
}

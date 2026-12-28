import { useState } from "react";
import { api } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import { formatDate } from "../constants/hazard";
import styles from "./CommentItem.module.css";

export default function CommentItem({ comment, onUpdated, onDeleted }) {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(comment.content);
  const [error, setError] = useState("");

  const canEdit = comment.user.id === user.id || user.role === "admin";

  const handleSave = async () => {
    setError("");
    const res = await api(`/api/comments/${comment.id}/`, {
      method: "PATCH",
      body: { content: text },
    });
    if (res.ok) {
      onUpdated(res.data);
      setEditing(false);
    } else {
      setError(res.data?.content?.[0] || "更新できませんでした");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("このコメントを削除しますか?")) return;
    const res = await api(`/api/comments/${comment.id}/`, { method: "DELETE" });
    if (res.ok) {
      onDeleted(comment.id);
    } else {
      setError("削除できませんでした");
    }
  };

  return (
    <li className={styles.item}>
      <p className={styles.meta}>
        {comment.user.username}({formatDate(comment.created_at)})
      </p>
      {editing ? (
        <>
          <textarea
            className={styles.textarea}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className={styles.button} onClick={handleSave}>
            保存
          </button>
          <button
            className={styles.button}
            onClick={() => {
              setEditing(false);
              setText(comment.content);
              setError("");
            }}
          >
            やめる
          </button>
        </>
      ) : (
        <>
          <p className={styles.content}>{comment.content}</p>
          {canEdit && (
            <div>
              <button
                className={styles.button}
                onClick={() => setEditing(true)}
              >
                編集
              </button>
              <button className={styles.button} onClick={handleDelete}>
                削除
              </button>
            </div>
          )}
        </>
      )}
      {error && <p className={styles.error}>{error}</p>}
    </li>
  );
}

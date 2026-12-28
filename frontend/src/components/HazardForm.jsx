import { useState } from "react";
import { CATEGORY, SEVERITY_LEVEL } from "../constants/hazard";
import styles from "./HazardForm.module.css";

export default function HazardForm({
  initial,
  isEdit,
  error,
  onSubmit,
  onDelete,
  onCancel,
}) {
  const [title, setTitle] = useState(initial.title);
  const [description, setDescription] = useState(initial.description);
  const [category, setCategory] = useState(initial.category);
  const [severity, setSeverity] = useState(initial.severity);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, description, category, severity });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.heading}>
        {isEdit ? "この地点を編集します" : "ここに地点を登録します"}
      </h3>

      <label className={styles.label}>
        タイトル
        <input
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          required
        />
      </label>

      <fieldset className={styles.fieldset}>
        <legend>カテゴリ</legend>
        {Object.entries(CATEGORY).map(([key, { label }]) => (
          <label key={key} className={styles.radio}>
            <input
              type="radio"
              name="category"
              value={key}
              checked={category === key}
              onChange={() => setCategory(key)}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend>危険度(3が一番危険)</legend>
        {Object.entries(SEVERITY_LEVEL).map(([key, level]) => (
          <label key={key} className={styles.radio}>
            <input
              type="radio"
              name="severity"
              value={key}
              checked={severity === key}
              onChange={() => setSeverity(key)}
            />
            {level}
          </label>
        ))}
      </fieldset>

      <label className={styles.label}>
        コメント
        <textarea
          className={styles.textarea}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      {error && <p className={styles.error}>{error}</p>}

      <button className={styles.submit} type="submit">
        {isEdit ? "更新" : "登録"}
      </button>
      {isEdit && (
        <button className={styles.delete} type="button" onClick={onDelete}>
          削除
        </button>
      )}
      <button className={styles.cancel} type="button" onClick={onCancel}>
        やめる
      </button>
    </form>
  );
}

import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function getCookie(name) {
  const found = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return found ? decodeURIComponent(found.split("=")[1]) : "";
}

function api(path, options = {}) {
  return fetch(`${API_URL}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCookie("csrftoken"),
    },
    ...options,
  });
}

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const init = async () => {
      await api("/api/auth/csrf/");
      const res = await api("/api/me/");
      if (res.ok) setUser(await res.json());
      setLoading(false);
    };
    init();
  }, []);

  const handleLogin = async () => {
    setError("");
    const res = await api("/api/auth/login/", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      setUser(data);
      setPassword("");
    } else {
      setError(data.detail || "ログインに失敗しました");
    }
  };

  const handleLogout = async () => {
    await api("/api/auth/logout/", { method: "POST" });
    setUser(null);
  };

  if (loading) return <p>読み込み中...</p>;

  if (user) {
    return (
      <div>
        <h1>Safety Map</h1>
        <p>
          {user.username}さん({user.role}) / 学校:{" "}
          {user.school?.name ?? "未設定"}
        </p>
        <button onClick={handleLogout}>ログアウト</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Safety Map</h1>
      <div>
        <input
          type="email"
          placeholder="メールアドレス"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <input
          type="password"
          placeholder="パスワード"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button onClick={handleLogin}>ログイン</button>
      {error && <p>{error}</p>}
    </div>
  );
}

export default App;

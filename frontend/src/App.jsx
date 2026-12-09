import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [status, setStatus] = useState("確認中...");

  useEffect(() => {
    fetch(`${API_URL}/api/health/`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("接続失敗"));
  }, []);

  return (
    <div>
      <h1>Safety Map</h1>
      <p>APIの状態: {status}</p>
    </div>
  );
}

export default App;

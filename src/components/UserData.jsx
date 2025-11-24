import { useEffect, useState } from "react";
import axios from "axios";

export default function User({ user }) {
  const [serverUser, setServerUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => {
        console.log("User from server:", res.data); 
        setServerUser(res.data);
      })
      .catch(() => {
        console.error("Failed to load user");
        setError("Не удалось загрузить данные пользователя");
      })
      .finally(() => setLoading(false));
  }, []);

  const displayUser = user || serverUser;

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!displayUser) return <p>Пользователь не найден</p>;

  return (
    <div className="border p-4 rounded shadow-sm">
      <h2>User Data</h2>
      <p><b>Name:</b> {displayUser.name}</p>
      <p><b>Username:</b> {displayUser.username}</p>
      <p><b>Email:</b> {displayUser.email}</p>
      {displayUser.address && <p><b>City:</b> {displayUser.address.city}</p>}
    </div>
  );
}


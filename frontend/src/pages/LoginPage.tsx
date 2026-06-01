import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ login: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/login", form);
      login(res.data.token, res.data.user);
      navigate("/cabinet");
    } catch (err: any) {
      setError(err.response?.data?.error || "Ошибка входа. Проверьте логин и пароль.");
    }
  };

  return (
    <div className="container-sm">
      <div className="card">
        <h1 style={{ marginBottom: 24 }}>Вход</h1>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Логин</label>
            <input
              className="form-control"
              value={form.login}
              onChange={(e) => setForm((f) => ({ ...f, login: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <input
              className="form-control"
              type="password"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            />
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: "100%", marginTop: 8 }}>
            Войти
          </button>
        </form>
        <p style={{ marginTop: 16, textAlign: "center", fontSize: 14 }}>
          Еще не зарегистрированы?{" "}
          <Link to="/register" style={{ color: "var(--primary)" }}>Регистрация</Link>
        </p>
      </div>
    </div>
  );
}

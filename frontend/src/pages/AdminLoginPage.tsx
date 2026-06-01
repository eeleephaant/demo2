import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ login: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:3000/api/v1/admin/login", form);
      localStorage.setItem("adminToken", res.data.token);
      navigate("/admin/dashboard");
    } catch {
      setError("Неверный логин или пароль администратора");
    }
  };

  return (
    <div className="container-sm">
      <div className="card">
        <h1 style={{ marginBottom: 8 }}>Водить.РФ — администратор</h1>
        <p style={{ color: "#666", marginBottom: 24, fontSize: 14 }}>Проверка и согласование заявок на обучение</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Логин</label>
            <input className="form-control" value={form.login} onChange={(e) => setForm((f) => ({ ...f, login: e.target.value }))} />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <input className="form-control" type="password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: "100%" }}>Войти</button>
        </form>
      </div>
    </div>
  );
}

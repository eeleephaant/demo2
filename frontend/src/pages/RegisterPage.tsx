import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    login: "",
    password: "",
    full_name: "",
    birth_date: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const e: Record<string, string> = {};
    if (!/^[a-zA-Z0-9]{6,}$/.test(form.login))
      e.login = "Логин: только латинские буквы и цифры, минимум 6 символов";
    if (form.password.length < 8)
      e.password = "Пароль: минимум 8 символов";
    if (!form.full_name.trim()) e.full_name = "Введите ФИО";
    if (!form.birth_date) e.birth_date = "Укажите дату рождения";
    if (!form.phone.trim()) e.phone = "Введите контактный телефон";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Введите корректный e-mail";
    return e;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    try {
      const res = await api.post("/register", { user: form });
      login(res.data.token, res.data.user);
      navigate("/cabinet");
    } catch (err: any) {
      setServerError(err.response?.data?.errors?.join(", ") || "Ошибка регистрации");
    }
  };

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className="container-sm">
      <div className="card">
        <h1 style={{ marginBottom: 24 }}>Регистрация</h1>
        {serverError && <div className="alert alert-error">{serverError}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Логин</label>
            <input className="form-control" value={form.login} onChange={set("login")} placeholder="Минимум 6 символов (латиница и цифры)" />
            {errors.login && <p className="error-text">{errors.login}</p>}
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <input className="form-control" type="password" value={form.password} onChange={set("password")} placeholder="Минимум 8 символов" />
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>
          <div className="form-group">
            <label>ФИО</label>
            <input className="form-control" value={form.full_name} onChange={set("full_name")} placeholder="Иванов Иван Иванович" />
            {errors.full_name && <p className="error-text">{errors.full_name}</p>}
          </div>
          <div className="form-group">
            <label>Дата рождения</label>
            <input className="form-control" type="date" value={form.birth_date} onChange={set("birth_date")} />
            {errors.birth_date && <p className="error-text">{errors.birth_date}</p>}
          </div>
          <div className="form-group">
            <label>Контактный телефон</label>
            <input className="form-control" value={form.phone} onChange={set("phone")} placeholder="+7 (999) 000-00-00" />
            {errors.phone && <p className="error-text">{errors.phone}</p>}
          </div>
          <div className="form-group">
            <label>E-mail</label>
            <input className="form-control" type="email" value={form.email} onChange={set("email")} placeholder="example@mail.ru" />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: "100%", marginTop: 8 }}>
            Зарегистрироваться
          </button>
        </form>
        <p style={{ marginTop: 16, textAlign: "center", fontSize: 14 }}>
          Уже зарегистрированы?{" "}
          <Link to="/login" style={{ color: "var(--primary)" }}>Вход</Link>
        </p>
      </div>
    </div>
  );
}

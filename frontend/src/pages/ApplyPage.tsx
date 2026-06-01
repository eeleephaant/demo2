import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";

const VEHICLE_TYPE_LABELS: Record<string, string> = {
  motorboat: "Катер",
  cruise_liner: "Круизный лайнер",
  yacht: "Яхта",
};

const PAYMENT_OPTIONS = [
  { value: "card", label: "Банковская карта" },
  { value: "bank_transfer", label: "Банковский перевод" },
  { value: "cash", label: "Наличные" },
];

interface Course { id: number; title: string; course_type: string; description: string; }

export default function ApplyPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [form, setForm] = useState({ course_id: "", start_date: "", payment_method: "card" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    api.get("/courses").then((r) => setCourses(r.data));
  }, [user]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.course_id) e.course_id = "Выберите программу обучения";
    if (!form.start_date) e.start_date = "Укажите дату начала обучения";
    return e;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    try {
      await api.post("/applications", { application: form });
      setSuccess(true);
      setTimeout(() => navigate("/cabinet"), 2000);
    } catch (err: any) {
      setServerError(err.response?.data?.errors?.join(", ") || "Ошибка при подаче заявки");
    }
  };

  if (success) {
    return (
      <div className="container-sm">
        <div className="card" style={{ textAlign: "center" }}>
          <h2 style={{ color: "var(--success)", marginBottom: 8 }}>Заявка подана!</h2>
          <p>Заявка сохранена и отправлена на согласование администратору. Перенаправление в личный кабинет...</p>
        </div>
      </div>
    );
  }

  const grouped = courses.reduce((acc, c) => {
    if (!acc[c.course_type]) acc[c.course_type] = [];
    acc[c.course_type].push(c);
    return acc;
  }, {} as Record<string, Course[]>);

  return (
    <div className="container-sm">
      <div className="card">
        <h1 style={{ marginBottom: 24 }}>Заявка на обучение</h1>
        {serverError && <div className="alert alert-error">{serverError}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Вид транспорта и программа</label>
            <select
              className="form-control"
              value={form.course_id}
              onChange={(e) => setForm((f) => ({ ...f, course_id: e.target.value }))}
            >
              <option value="">— Выберите программу —</option>
              {Object.entries(grouped).map(([type, list]) => (
                <optgroup key={type} label={VEHICLE_TYPE_LABELS[type]}>
                  {list.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.course_id && <p className="error-text">{errors.course_id}</p>}
          </div>
          <div className="form-group">
            <label>Дата начала обучения</label>
            <input
              className="form-control"
              type="date"
              value={form.start_date}
              onChange={(e) => setForm((f) => ({ ...f, start_date: e.target.value }))}
              min={new Date().toISOString().split("T")[0]}
            />
            {errors.start_date && <p className="error-text">{errors.start_date}</p>}
          </div>
          <div className="form-group">
            <label>Способ оплаты</label>
            <select
              className="form-control"
              value={form.payment_method}
              onChange={(e) => setForm((f) => ({ ...f, payment_method: e.target.value }))}
            >
              {PAYMENT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: "100%", marginTop: 8 }}>
            Подать заявку
          </button>
        </form>
      </div>
    </div>
  );
}

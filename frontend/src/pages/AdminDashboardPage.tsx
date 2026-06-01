import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const STATUS_LABELS: Record<string, string> = {
  new_application: "Новая",
  in_progress: "Идет обучение",
  completed: "Обучение завершено",
};

const STATUS_BADGE: Record<string, string> = {
  new_application: "badge-new",
  in_progress: "badge-progress",
  completed: "badge-done",
};

const PAYMENT_LABELS: Record<string, string> = {
  card: "Банковская карта",
  bank_transfer: "Банковский перевод",
  cash: "Наличные",
};

const NEXT_STATUSES: Record<string, { value: string; label: string }[]> = {
  new_application: [{ value: "in_progress", label: "Начать обучение" }],
  in_progress: [{ value: "completed", label: "Завершить обучение" }],
  completed: [],
};

interface AppItem {
  id: number;
  user: { id: number; full_name: string; email: string; phone: string };
  course: { id: number; title: string; course_type: string };
  start_date: string;
  payment_method: string;
  status: string;
}

const adminApi = () => {
  const token = localStorage.getItem("adminToken");
  return axios.create({
    baseURL: "http://localhost:3000/api/v1/admin",
    headers: { Authorization: `Bearer ${token}` },
  });
};

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<AppItem[]>([]);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) { navigate("/admin"); return; }
    adminApi().get("/applications")
      .then((r) => setApplications(r.data))
      .catch(() => { navigate("/admin"); });
  }, []);

  const changeStatus = async (id: number, status: string) => {
    try {
      const res = await adminApi().patch(`/applications/${id}`, { status });
      setApplications((apps) => apps.map((a) => a.id === id ? res.data : a));
    } catch {
      setError("Ошибка при обновлении статуса");
    }
  };

  const filtered = filter === "all" ? applications : applications.filter((a) => a.status === filter);

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1>Панель администратора</h1>
        <button className="btn btn-outline btn-sm" onClick={() => { localStorage.removeItem("adminToken"); navigate("/admin"); }}>
          Выйти
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {[
            { value: "all", label: "Все" },
            { value: "new_application", label: "Новые" },
            { value: "in_progress", label: "Идет обучение" },
            { value: "completed", label: "Завершённые" },
          ].map((f) => (
            <button
              key={f.value}
              className={`btn btn-sm ${filter === f.value ? "btn-primary" : "btn-outline"}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card"><p>Заявок нет.</p></div>
      ) : (
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Пользователь</th>
                <th>Программа</th>
                <th>Дата начала</th>
                <th>Оплата</th>
                <th>Статус</th>
                <th>Действие</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((app) => (
                <tr key={app.id}>
                  <td>{app.id}</td>
                  <td>
                    <strong>{app.user.full_name}</strong>
                    <br />
                    <span style={{ fontSize: 12, color: "#666" }}>{app.user.email}</span>
                    <br />
                    <span style={{ fontSize: 12, color: "#666" }}>{app.user.phone}</span>
                  </td>
                  <td>{app.course.title}</td>
                  <td>{app.start_date}</td>
                  <td>{PAYMENT_LABELS[app.payment_method]}</td>
                  <td><span className={`badge ${STATUS_BADGE[app.status]}`}>{STATUS_LABELS[app.status]}</span></td>
                  <td>
                    {NEXT_STATUSES[app.status]?.map((s) => (
                      <button key={s.value} className="btn btn-primary btn-sm" onClick={() => changeStatus(app.id, s.value)}>
                        {s.label}
                      </button>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

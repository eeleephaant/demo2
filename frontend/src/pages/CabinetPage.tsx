import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";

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

const VEHICLE_TYPE_LABELS: Record<string, string> = {
  motorboat: "Катер",
  cruise_liner: "Круизный лайнер",
  yacht: "Яхта",
};

interface Review { id: number; content: string; }
interface ApplicationItem {
  id: number;
  course: { id: number; title: string; course_type: string };
  start_date: string;
  payment_method: string;
  status: string;
  reviews: Review[];
}

export default function CabinetPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [reviewTexts, setReviewTexts] = useState<Record<number, string>>({});
  const [reviewErrors, setReviewErrors] = useState<Record<number, string>>({});
  const [reviewSuccess, setReviewSuccess] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    api.get("/applications").then((r) => setApplications(r.data));
  }, [user]);

  const submitReview = async (appId: number) => {
    const content = reviewTexts[appId]?.trim();
    if (!content) {
      setReviewErrors((e) => ({ ...e, [appId]: "Введите текст отзыва" }));
      return;
    }
    try {
      const res = await api.post(`/applications/${appId}/reviews`, { review: { content } });
      setApplications((apps) =>
        apps.map((a) => a.id === appId ? { ...a, reviews: [...a.reviews, res.data] } : a)
      );
      setReviewTexts((t) => ({ ...t, [appId]: "" }));
      setReviewErrors((e) => ({ ...e, [appId]: "" }));
      setReviewSuccess((s) => ({ ...s, [appId]: true }));
    } catch {
      setReviewErrors((e) => ({ ...e, [appId]: "Ошибка при отправке отзыва" }));
    }
  };

  return (
    <div className="container">
      <h1 style={{ marginBottom: 8 }}>Личный кабинет</h1>
      <p style={{ color: "#555", marginBottom: 24 }}>Добро пожаловать, {user?.full_name}</p>

      {applications.length === 0 ? (
        <div className="card">
          <p>У вас пока нет заявок. <a href="/apply" style={{ color: "var(--primary)" }}>Подать заявку</a></p>
        </div>
      ) : (
        applications.map((app) => (
          <div className="card" key={app.id} style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
              <div>
                <h3>{app.course.title}</h3>
                <p style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
                  {VEHICLE_TYPE_LABELS[app.course.course_type] && (
                    <>Вид транспорта: {VEHICLE_TYPE_LABELS[app.course.course_type]} &nbsp;|&nbsp; </>
                  )}
                  Дата начала: {app.start_date} &nbsp;|&nbsp; Оплата: {PAYMENT_LABELS[app.payment_method]}
                </p>
              </div>
              <span className={`badge ${STATUS_BADGE[app.status]}`}>{STATUS_LABELS[app.status]}</span>
            </div>

            {app.reviews.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <h3 style={{ marginBottom: 8, fontSize: 14, fontWeight: 500 }}>Отзывы:</h3>
                {app.reviews.map((r) => (
                  <p key={r.id} style={{ background: "var(--bg-light)", padding: "8px 12px", borderRadius: 6, fontSize: 14, marginBottom: 6 }}>
                    {r.content}
                  </p>
                ))}
              </div>
            )}

            <div style={{ marginTop: 16 }}>
              <textarea
                className="form-control"
                placeholder="Оставить отзыв о полученных услугах..."
                value={reviewTexts[app.id] || ""}
                onChange={(e) => setReviewTexts((t) => ({ ...t, [app.id]: e.target.value }))}
              />
              {reviewErrors[app.id] && <p className="error-text">{reviewErrors[app.id]}</p>}
              {reviewSuccess[app.id] && <p style={{ color: "var(--success)", fontSize: 12, marginTop: 4 }}>Отзыв отправлен!</p>}
              <button className="btn btn-outline btn-sm" style={{ marginTop: 8 }} onClick={() => submitReview(app.id)}>
                Отправить отзыв
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

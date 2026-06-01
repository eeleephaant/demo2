import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div>
      <div style={{ background: "var(--accent)", color: "#fff", padding: "60px 32px", textAlign: "center" }}>
        <h1 style={{ color: "#fff", marginBottom: 16 }}>Водить.РФ</h1>
        <p style={{ fontSize: 18, opacity: 0.9, marginBottom: 32 }}>
          Портал записи на курсы обучения вождению речного транспорта:<br />
          катеры, круизные лайнеры, яхты
        </p>
        {user ? (
          <Link to="/apply" className="btn btn-primary" style={{ background: "#fff", color: "var(--accent)", fontSize: 18 }}>
            Подать заявку на обучение
          </Link>
        ) : (
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <Link to="/register" className="btn" style={{ background: "#fff", color: "var(--accent)", fontSize: 16 }}>
              Зарегистрироваться
            </Link>
            <Link to="/login" className="btn btn-outline" style={{ borderColor: "#fff", color: "#fff", fontSize: 16 }}>
              Войти
            </Link>
          </div>
        )}
      </div>

      <div className="container">
        <h2 style={{ textAlign: "center", marginBottom: 32 }}>Виды транспорта</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {[
            { title: "Катер", desc: "Обучение управлению моторным катером на реках и водохранилищах" },
            { title: "Круизный лайнер", desc: "Подготовка к работе на пассажирских круизных судах" },
            { title: "Яхта", desc: "Курсы вождения парусных и моторных яхт для частных владельцев" },
          ].map((c) => (
            <div className="card" key={c.title} style={{ textAlign: "center" }}>
              <h3 style={{ marginBottom: 8 }}>{c.title}</h3>
              <p style={{ color: "#555", fontSize: 14 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

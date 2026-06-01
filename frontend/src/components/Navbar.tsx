import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Водить.РФ</Link>
      <div className="navbar-nav">
        {user ? (
          <>
            <Link to="/cabinet" className="nav-link">Личный кабинет</Link>
            <Link to="/apply" className="nav-link">Подать заявку</Link>
            <button className="btn btn-outline btn-sm" style={{ color: "#fff", borderColor: "#fff" }} onClick={handleLogout}>
              Выйти
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Войти</Link>
            <Link to="/register" className="nav-link">Регистрация</Link>
          </>
        )}
      </div>
    </nav>
  );
}

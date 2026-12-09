import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navigation() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout(); // token silinir, user null olur
    navigate("/");
  }

  return (
    <nav>
      <NavLink to="/" end>
        Ana Sayfa
      </NavLink>
      <NavLink to="/events">Etkinlikler</NavLink>

      {/* Token kontrolü bitene kadar oturum kısmını gösterme */}
      {!loading &&
        (user ? (
          <>
            <NavLink to="/admin">Yönetim</NavLink>
            <span className="kullanici">{user.name}</span>
            <button type="button" className="cikis" onClick={handleLogout}>
              Çıkış
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Giriş</NavLink>
            <NavLink to="/register">Kayıt</NavLink>
          </>
        ))}
    </nav>
  );
}

export default Navigation;
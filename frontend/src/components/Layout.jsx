import { NavLink, Outlet, useNavigate } from "react-router-dom"; // Importă componente de rutare React Router
import { useAuth } from "../auth/AuthContext.jsx"; // Importă contextul de autentificare
import styles from "./Layout.module.css"; // Importă stilurile locale ale layout-ului

function navClass({ isActive }) { // Returnează clasa activă sau normală pentru NavLink
  return isActive ? `${styles.link} ${styles.active}` : styles.link; // Combină clasele la activ
}

export default function Layout() { // Componenta de layout comun tuturor paginilor
  const { user, logout } = useAuth(); // Citește utilizatorul curent și funcția de ieșire
  const navigate = useNavigate(); // Permite redirecționarea la /login după logout

  function handleLogout() { // Închide sesiunea și trimite utilizatorul la pagina de autentificare
    logout();
    navigate("/login");
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <span className={styles.logo}>🕯️ BiblioTech</span>
          <nav className={styles.nav} data-testid="nav">
            {user && (
              <NavLink to="/" end className={navClass}>
                Biblioteca
              </NavLink>
            )}
            <NavLink to="/despre" className={navClass}>
              Despre
            </NavLink>
            {user ? (
              <>
                <span className={styles.user}>{user.nume}</span>
                <button
                  type="button"
                  className={styles.logout}
                  onClick={handleLogout}
                  data-testid="logout"
                >
                  Ieșire
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navClass}>
                  Autentificare
                </NavLink>
                <NavLink to="/register" className={navClass}>
                  Cont nou
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>🕯️ BiblioTech — Proiect Tehnologii Web</footer>
    </>
  );
}

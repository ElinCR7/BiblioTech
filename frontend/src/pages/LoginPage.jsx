import { useState } from "react"; // Hook pentru starea formularului controlat
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"; // Rutare și redirecționare
import { useAuth } from "../auth/AuthContext.jsx"; // Acces la starea și funcția de login
import styles from "./AuthForm.module.css"; // Stiluri locale pentru formularele de autentificare

export default function LoginPage() { // Pagina de autentificare (/login)
  const { user, login } = useAuth(); // Citește utilizatorul curent și funcția login
  const navigate = useNavigate(); // Navigare programatică după autentificare
  const location = useLocation(); // Citește destinația reținută de ProtectedRoute
  const [email, setEmail] = useState(""); // Câmp controlat pentru email
  const [parola, setParola] = useState(""); // Câmp controlat pentru parolă
  const [eroare, setEroare] = useState(""); // Mesaj de eroare afișat utilizatorului
  const [trimite, setTrimite] = useState(false); // Dezactivează butonul pe durata cererii

  // Pagina pe care utilizatorul a încercat să o deschidă înainte de redirecționare
  const destinatie = location.state?.from?.pathname || "/";

  if (user) return <Navigate to={destinatie} replace />; // Dacă e deja autentificat, redirecționează imediat

  async function handleSubmit(e) { // Trimite datele de autentificare la server
    e.preventDefault(); // Oprește reîncărcarea paginii
    if (!email.trim() || !parola) { // Validare locală minimă
      setEroare("Completează email-ul și parola.");
      return;
    }
    setEroare(""); // Curăță eroarea anterioară
    setTrimite(true); // Marchează trimiterea în curs
    try {
      await login(email, parola); // Apelează POST /auth/login prin AuthContext
      navigate(destinatie, { replace: true }); // Revine la pagina cerută inițial
    } catch (err) {
      setEroare(err.message); // Afișează mesajul primit de la server
    } finally {
      setTrimite(false); // Reactivează butonul
    }
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <h2>Autentificare</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            data-testid="login-email"
          />
        </label>
        <label>
          Parolă
          <input
            type="password"
            value={parola}
            onChange={(e) => setParola(e.target.value)}
            autoComplete="current-password"
            data-testid="login-password"
          />
        </label>
        {eroare && (
          <p className="error" data-testid="login-error">
            {eroare}
          </p>
        )}
        <button type="submit" className="btn" disabled={trimite} data-testid="login-submit">
          {trimite ? "Se verifică..." : "Intră în cont"}
        </button>
      </form>
      <p className={styles.alt}>
        Nu ai cont? <Link to="/register">Creează unul</Link>
      </p>
      <p className={styles.demo}>
        Conturi demo: <strong>cristiano@bibliotech.ro</strong> (CristianoRonaldo) / <strong>elin@bibliotech.ro</strong> (DogaruElin)
        <br />
        Parolă: <strong>parola123</strong>
      </p>
    </section>
  );
}

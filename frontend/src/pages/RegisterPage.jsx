import { useState } from "react"; // Hook pentru câmpurile controlate
import { Link, Navigate, useNavigate } from "react-router-dom"; // Rutare și redirecționare
import { useAuth } from "../auth/AuthContext.jsx"; // Acces la utilizator și funcția register
import styles from "./AuthForm.module.css"; // Stiluri comune formularelor de autentificare

const PAROLA_MIN = 8; // Lungimea minimă a parolei (identică cu validarea de pe server)

export default function RegisterPage() { // Pagina de creare cont nou (/register)
  const { user, register } = useAuth(); // Citește starea curentă și funcția register
  const navigate = useNavigate(); // Navigare către "/" după înregistrare
  const [nume, setNume] = useState(""); // Câmp controlat pentru nume
  const [email, setEmail] = useState(""); // Câmp controlat pentru email
  const [parola, setParola] = useState(""); // Câmp controlat pentru parolă
  const [confirmare, setConfirmare] = useState(""); // Câmp controlat pentru confirmarea parolei
  const [eroare, setEroare] = useState(""); // Mesaj de eroare (local sau de la server)
  const [trimite, setTrimite] = useState(false); // Dezactivează butonul pe durata cererii

  if (user) return <Navigate to="/" replace />; // Utilizatorii autentificați nu mai văd formularul

  function valideaza() { // Validare locală înainte de trimitere
    if (!nume.trim()) return "Numele este obligatoriu.";
    if (!email.includes("@")) return "Email invalid.";
    if (parola.length < PAROLA_MIN) {
      return `Parola trebuie să aibă minimum ${PAROLA_MIN} caractere.`;
    }
    if (parola !== confirmare) return "Parolele nu coincid.";
    return "";
  }

  async function handleSubmit(e) { // Trimite cererea de înregistrare către backend
    e.preventDefault(); // Oprește reîncărcarea paginii
    const mesaj = valideaza(); // Rulează validările locale
    if (mesaj) {
      setEroare(mesaj);
      return;
    }
    setEroare(""); // Curăță eroarea anterioară
    setTrimite(true); // Marchează trimiterea
    try {
      await register(nume.trim(), email, parola); // Trimite POST /auth/register și salvează token-ul
      navigate("/", { replace: true }); // Intră direct în bibliotecă
    } catch (err) {
      setEroare(err.message); // Afișează eroarea primită de la server (ex: 409)
    } finally {
      setTrimite(false); // Reactivează butonul
    }
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <h2>Cont nou</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Nume
          <input
            type="text"
            value={nume}
            onChange={(e) => setNume(e.target.value)}
            autoComplete="name"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </label>
        <label>
          Parolă
          <input
            type="password"
            value={parola}
            onChange={(e) => setParola(e.target.value)}
            autoComplete="new-password"
          />
        </label>
        <label>
          Confirmă parola
          <input
            type="password"
            value={confirmare}
            onChange={(e) => setConfirmare(e.target.value)}
            autoComplete="new-password"
          />
        </label>
        {eroare && <p className="error">{eroare}</p>}
        <button type="submit" className="btn" disabled={trimite}>
          {trimite ? "Se creează..." : "Creează cont"}
        </button>
      </form>
      <p className={styles.alt}>
        Ai deja cont? <Link to="/login">Autentifică-te</Link>
      </p>
    </section>
  );
}

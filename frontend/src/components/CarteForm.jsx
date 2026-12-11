import { useState } from "react"; // Hook-ul React pentru câmpurile controlate ale formularului
import styles from "./CarteForm.module.css"; // Stilurile locale ale formularului (CSS Module)

const TITLU_MAX = 150; // Lungimea maximă a titlului (identică cu MariaDB VARCHAR(150))
const GOL = { // Valorile implicite pentru o carte nouă
  titluAutor: "", // Titlu gol
  gen_id: null, // Fără gen selectat implicit
  format: "Broșată", // Format implicit
  rating: 5, // Evaluare implicită 5 stele
  citita: false, // Implicit disponibilă / necitită
}; // Închide GOL

export default function CarteForm({ // Formular refolosibil pentru adăugare (CartiPage) și editare (CarteDetaliuPage)
  genuri = [], // Lista de genuri venită din GET /genuri
  initial = GOL, // Valorile inițiale (goale la adăugare, cartea existentă la editare)
  onSubmit, // Funcția asincronă de salvare (POST sau PATCH)
  submitLabel = "✨ Adaugă pe Raft", // Textul butonului de trimitere
  resetDupaSalvare = true, // Golește formularul după salvare (false la editare)
  arataStatus = false, // Afișează bifa "Citită" doar pe pagina de editare
}) {
  const [titluAutor, setTitluAutor] = useState(initial.titluAutor); // State pentru titlu și autor
  const [genId, setGenId] = useState(initial.gen_id ?? null); // State pentru ID-ul genului ales (sau null)
  const [format, setFormat] = useState(initial.format || "Broșată"); // State pentru formatul cărții
  const [rating, setRating] = useState(initial.rating ?? 5); // State pentru evaluarea în stele (1–5)
  const [citita, setCitita] = useState(Boolean(initial.citita)); // State pentru statusul citita
  const [formError, setFormError] = useState(null); // State pentru mesajul de validare sau eroare server
  const [submitting, setSubmitting] = useState(false); // Blochează dubla trimitere cât timp serverul procesează

  async function handleSubmit(e) { // Funcția apelată la trimiterea formularului
    e.preventDefault(); // Oprește reîncărcarea implicită a paginii
    const titluCurat = titluAutor.trim(); // Elimină spațiile de la început și sfârșit

    if (titluCurat.length === 0) { // Verifică să nu fie gol
      setFormError("Titlul și autorul sunt obligatorii."); // Afișează eroarea inline
      return; // Oprește trimiterea către server
    } // Închide if

    if (titluCurat.length > TITLU_MAX) { // Verifică limita maximă de 150 de caractere
      setFormError(`Titlul și autorul pot avea cel mult ${TITLU_MAX} de caractere.`); // Afișează eroarea inline
      return; // Oprește trimiterea către server
    } // Închide if

    setFormError(null); // Curăță eroarea anterioară
    setSubmitting(true); // Dezactivează butonul până răspunde serverul

    try { // Trimite cererea POST sau PATCH prin callback-ul onSubmit
      await onSubmit({ // Așteaptă confirmarea de la server
        titluAutor: titluCurat, // Titlul curățat
        gen_id: genId, // ID-ul genului (număr sau null)
        format, // Formatul ales
        rating: Number(rating), // Nota ca număr întreg
        citita, // Statusul citita (boolean)
      }); // Închide onSubmit
      if (resetDupaSalvare) { // Resetează câmpurile doar la adăugare, nu la editare
        setTitluAutor(GOL.titluAutor); // Golește titlul
        setGenId(GOL.gen_id); // Resetează genul
        setFormat(GOL.format); // Resetează formatul
        setRating(GOL.rating); // Resetează rating-ul la 5 stele
        setCitita(GOL.citita); // Resetează statusul
      } // Închide if
    } catch (err) { // Dacă serverul este oprit sau returnează eroare
      setFormError(err.message); // Păstrează textul introdus și afișează eroarea
    } finally { // Rulează indiferent de rezultat
      setSubmitting(false); // Reactivează butonul de trimitere
    } // Închide try-catch-finally
  } // Închide handleSubmit

  return ( // Randează formularul
    <form
      className={`panel ${styles.form}`}
      onSubmit={handleSubmit}
      noValidate
      data-testid="form"
    >
      {/* Antetul formularului (afișat la adăugare) */}
      {!arataStatus && (
        <div className={styles.header}>
          <h2 className={styles.title}>🕯️ Adaugă un Volum Nou în Arhivă</h2>
          <p className={styles.subtitle}>
            Completează detaliile manuscrisului pentru a-l așeza pe raft
          </p>
        </div>
      )}

      {/* Grila câmpurilor controlate */}
      <div className={styles.grid}>
        <div className={styles.fieldWide}>
          <label className={styles.label} htmlFor="titlu-autor">
            Titlu - Autor
          </label>
          <input
            id="titlu-autor"
            type="text"
            className={styles.input}
            placeholder="Ex: Dune - Frank Herbert"
            value={titluAutor}
            onChange={(e) => setTitluAutor(e.target.value)}
            maxLength={TITLU_MAX}
            data-testid="form-title"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="gen-carte">
            Colecție / Gen
          </label>
          <select
            id="gen-carte"
            className={styles.select}
            value={genId ?? ""}
            onChange={(e) => setGenId(e.target.value === "" ? null : Number(e.target.value))}
            data-testid="form-gen_id"
          >
            <option value="">Fără gen</option>
            {genuri.map((g) => (
              <option key={g.id} value={g.id}>
                {g.nume}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="format-carte">
            Format
          </label>
          <select
            id="format-carte"
            className={styles.select}
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            data-testid="form-format"
          >
            <option value="Broșată">Broșată</option>
            <option value="Cartonată">Cartonată</option>
            <option value="Digitală">Digitală</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="rating-carte">
            Evaluare
          </label>
          <select
            id="rating-carte"
            className={styles.select}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            data-testid="form-rating"
          >
            <option value={5}>★★★★★ (5/5)</option>
            <option value={4}>★★★★ (4/5)</option>
            <option value={3}>★★★ (3/5)</option>
            <option value={2}>★★ (2/5)</option>
            <option value={1}>★ (1/5)</option>
          </select>
        </div>
      </div>

      {/* Bifa de status (vizibilă doar în modul de editare) */}
      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={citita}
            onChange={(e) => setCitita(e.target.checked)}
            data-testid="form-citita"
          />
          <span>Citită / Împrumutată</span>
        </label>
      )}

      {/* Mesaj de eroare inline (validare sau server) */}
      {formError && (
        <p className="error" data-testid="form-error">
          {formError}
        </p>
      )}

      {/* Butonul de trimitere */}
      <div className={styles.actions}>
        <button
          type="submit"
          className={`btn ${styles.submitBtn}`}
          disabled={submitting}
          data-testid="form-submit"
        >
          {submitting ? "⏳ Se salvează..." : submitLabel}
        </button>
      </div>
    </form>
  ); // Închide return
} // Închide CarteForm
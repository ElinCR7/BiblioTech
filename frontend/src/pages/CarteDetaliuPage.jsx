import { useEffect, useState } from "react"; // Importă hook-urile React pentru state și efecte
import { Link, useNavigate, useParams } from "react-router-dom"; // Importă Link, useNavigate și useParams
import CarteForm from "../components/CarteForm.jsx"; // Refolosește formularul pentru modul de editare
import { deleteCarte, fetchCarte, fetchGenuri, updateCarte } from "../api.js"; // Funcțiile API
import styles from "./CarteDetaliuPage.module.css"; // Stilurile locale ale paginii de detaliu

export default function CarteDetaliuPage() { // Componenta paginii de detaliu (/carti/:id)
  const { id } = useParams(); // Extrage id-ul din adresă
  const navigate = useNavigate(); // Permite redirecționarea către "/" după ștergere
  const [carte, setCarte] = useState(null); // State pentru datele cărții
  const [genuri, setGenuri] = useState([]); // State pentru lista de genuri (folosită la editare)
  const [loading, setLoading] = useState(true); // Indicator de încărcare
  const [error, setError] = useState(null); // Mesaj de eroare (ex: 404)
  const [editare, setEditare] = useState(false); // Comută între vizualizare și formularul de editare

  useEffect(() => { // Încarcă cartea și lista de genuri în paralel când se schimbă id-ul
    let ignore = false; // Previne actualizarea state-ului după demontare
    Promise.all([fetchCarte(id), fetchGenuri()]) // Trimite ambele cereri simultan
      .then(([dateCarte, dateGenuri]) => { // Dacă ambele reușesc
        if (!ignore) { // Verifică dacă pagina e încă montată
          setCarte(dateCarte); // Salvează cartea
          setGenuri(dateGenuri); // Salvează genurile
          setError(null); // Curăță eventualele erori anterioare
        } // Închide if
      }) // Închide then
      .catch((err) => { // Dacă serverul returnează eroare (ex: 404)
        if (!ignore) setError(err.message); // Salvează mesajul de eroare
      }) // Închide catch
      .finally(() => { // Indiferent de rezultat
        if (!ignore) setLoading(false); // Oprește indicatorul de încărcare
      }); // Închide finally
    return () => { // Curățare la demontare
      ignore = true; // Marchează efectul ca expirat
    }; // Închide return
  }, [id]); // Rerulează când se schimbă id-ul din URL

  async function handleSave(modificari) { // Salvează modificările din formular (PATCH /carti/:id)
    const actualizat = await updateCarte(carte.id, modificari); // Trimite PATCH la server
    setCarte(actualizat); // Actualizează state-ul cu obiectul complet primit de la server
    setEditare(false); // Revine la modul de vizualizare
  } // Închide handleSave

  async function handleDelete() { // Șterge cartea (DELETE /carti/:id) cu confirmare
    if (!window.confirm(`Ștergi "${carte.titluAutor}"?`)) return; // Cere confirmarea utilizatorului
    try { // Încearcă ștergerea pe server
      await deleteCarte(carte.id); // Trimite DELETE
      navigate("/"); // Revine la lista principală fără reîncărcare
    } catch (err) { // Dacă serverul dă eroare
      setError(err.message); // Afișează eroarea pe pagină
    } // Închide try-catch
  } // Închide handleDelete

  if (loading) { // Stare de încărcare
    return (
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  } // Închide if loading

  if (error && !carte) { // Eroare la încărcarea inițială (ex: 404)
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Cartea nu a putut fi încărcată: {error}
        </p>
        <Link to="/">Înapoi la bibliotecă</Link>
      </section>
    );
  } // Închide if error

  return ( // Randează pagina de detaliu sau formularul de editare
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        ← Înapoi la bibliotecă
      </Link>

      {editare ? ( // Dacă utilizatorul a apăsat "Editează"
        <>
          <h2>Editează cartea</h2>
          <CarteForm
            genuri={genuri}
            initial={carte}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button
            type="button"
            className={styles.cancel}
            onClick={() => setEditare(false)}
          >
            Renunță
          </button>
        </>
      ) : ( // Altfel afișează detaliile cărții
        <>
          <h2 className={carte.citita ? styles.done : undefined} data-testid="detail-title">
            {carte.titluAutor}
          </h2>

          <dl className={styles.fields}>
            <dt>Gen</dt>
            <dd>
              <span className="badge">{carte.gen_nume ?? "Fără gen"}</span>
            </dd>

            <dt>Format</dt>
            <dd>{carte.format || "Broșată"}</dd>

            <dt>Evaluare</dt>
            <dd>
              {"★".repeat(Number(carte.rating) || 5)} ({carte.rating || 5}/5)
            </dd>

            <dt>Status</dt>
            <dd>{carte.citita ? "Împrumutată / Citită" : "Disponibilă"}</dd>

            <dt>Creat la</dt>
            <dd>{new Date(carte.created_at).toLocaleString("ro-RO")}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  ); // Închide return
} // Închide CarteDetaliuPage
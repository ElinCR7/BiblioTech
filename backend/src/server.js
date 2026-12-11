import "dotenv/config"; // Încarcă variabilele din backend/.env înainte de orice alt import
import app from "./app.js"; // Importă aplicația Express configurată
import { pool } from "./db.js"; // Importă pool-ul de conexiuni MariaDB

const PORT = Number(process.env.PORT) || 3001; // Portul pe care ascultă serverul API

try { // Verifică conexiunea la MariaDB înainte să pornească serverul HTTP
  await pool.query("SELECT 1"); // Trimite o interogare simplă de test către baza de date
  console.log("Conectat la MariaDB"); // Confirmă conexiunea în consolă
} catch (err) { // Dacă MariaDB e oprită sau datele din .env sunt greșite
  console.error("Nu mă pot conecta la baza de date:", err.message); // Afișează motivul
  process.exit(1); // Oprește procesul cu cod de eroare
} // Închide blocul try-catch

app.listen(PORT, () => { // Pornește serverul Express pe portul configurat
  console.log(`API pornit pe http://localhost:${PORT}`); // Afișează adresa API-ului
}); // Închide app.listen
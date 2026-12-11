import { Router } from "express"; // Importă Router din Express
import { pool } from "../db.js"; // Importă pool-ul MariaDB
import { parseId, valideazaCarte } from "../validation.js"; // Importă funcțiile de validare

const router = Router(); // Creează routerul pentru /carti

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.

const SELECT_CARTE = `
  SELECT c.id, c.titluAutor, c.citita, c.format, c.rating, c.gen_id,
         g.nume AS gen_nume, c.created_at
  FROM carti c
  LEFT JOIN genuri g ON g.id = c.gen_id
`; // Interogare comună cu LEFT JOIN ca să aducă numele genului (sau NULL dacă nu are gen)

function mapCarte(row) { // Transformă un rând din MariaDB într-un obiect JSON curat
  return { ...row, citita: Boolean(row.citita) }; // MariaDB întoarce 0/1 pentru BOOLEAN; convertim la true/false
} // Închide mapCarte

async function getCarte(id, userId) { // Caută o singură carte după id și user_id (proprietarul din token)
  const [rows] = await pool.query( // Interogare parametrizată (fără SQL injection)
    `${SELECT_CARTE} WHERE c.id = ? AND c.user_id = ?`, // Condiție pe id și utilizator
    [id, userId] // Valorile transmise separat driverului
  ); // Așteaptă rezultatul
  return rows.length ? mapCarte(rows[0]) : null; // Returnează cartea sau null dacă nu există sau aparține altcuiva
} // Închide getCarte

async function loadCarte(req, res) { // Helper comun pentru GET/:id, PATCH/:id și DELETE/:id
  const id = parseId(req.params.id); // Validează că :id este întreg pozitiv
  if (!id) { // Dacă :id nu e valid (ex: /carti/abc)
    res.status(400).json({ error: "Id invalid" }); // Răspunde cu 400 Bad Request
    return null; // Oprește execuția
  } // Închide if
  const carte = await getCarte(id, req.user.id); // Caută cartea exclusiv în biblioteca utilizatorului din token
  if (!carte) { // Dacă nu există sau aparține altui utilizator, răspunde cu 404 (nu 403)
    res.status(404).json({ error: "Cartea nu există" }); // Răspunde cu 404 Not Found
    return null; // Oprește execuția
  } // Închide if
  return carte; // Returnează cartea găsită
} // Închide loadCarte

router.get("/", async (req, res) => { // GET /carti — listează doar cărțile utilizatorului autentificat
  const [rows] = await pool.query( // Ordonează: necitite primele, apoi cele mai noi
    `${SELECT_CARTE} WHERE c.user_id = ? ORDER BY c.citita ASC, c.created_at DESC, c.id DESC`,
    [req.user.id] // Parametru pentru user_id din token
  ); // Așteaptă rezultatul
  res.json(rows.map(mapCarte)); // Convertește citita la boolean și trimite JSON
}); // Închide GET /carti

router.get("/:id", async (req, res) => { // GET /carti/:id — detaliile unei singure cărți a utilizatorului
  const carte = await loadCarte(req, res); // Încarcă și verifică existența + proprietatea
  if (carte) res.json(carte); // Trimite cartea ca JSON
}); // Închide GET /carti/:id

router.post("/", async (req, res) => { // POST /carti — adaugă o carte nouă pentru utilizatorul din token
  const { erori, date } = valideazaCarte(req.body ?? {}); // Validează corpul cererii (ignoră orice user_id trimis de client)
  if (erori.length > 0) { // Dacă există erori de validare
    return res.status(400).json({ error: erori.join("; ") }); // Răspunde cu 400
  } // Închide if
  const [result] = await pool.query( // Inserează cartea cu interogare parametrizată
    `INSERT INTO carti (user_id, gen_id, titluAutor, citita, format, rating)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [req.user.id, date.gen_id, date.titluAutor, date.citita, date.format, date.rating]
  ); // Așteaptă inserarea
  res.status(201).json(await getCarte(result.insertId, req.user.id)); // Returnează 201 cu cartea completă (inclusiv gen_nume)
}); // Închide POST /carti

router.patch("/:id", async (req, res) => { // PATCH /carti/:id — actualizează parțial o carte a utilizatorului
  const carte = await loadCarte(req, res); // Verifică existența și proprietatea cărții
  if (!carte) return; // Oprește dacă e 400/404

  const { erori, date } = valideazaCarte(req.body ?? {}, { partial: true }); // Validare parțială (ignoră user_id)
  if (erori.length > 0) { // Dacă există erori
    return res.status(400).json({ error: erori.join("; ") }); // Răspunde cu 400
  } // Închide if
  const coloane = Object.keys(date); // Ia doar câmpurile trimise și validate
  if (coloane.length === 0) { // Dacă nu a fost trimis nimic valid
    return res.status(400).json({ error: "Nimic de actualizat" }); // Răspunde cu 400
  } // Închide if

  const set = coloane.map((col) => `${col} = ?`).join(", "); // Construiește clauza SET doar din nume de coloane validate
  await pool.query( // Execută UPDATE parametrizat cu verificare de proprietate
    `UPDATE carti SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), carte.id, req.user.id]
  ); // Așteaptă actualizarea
  res.json(await getCarte(carte.id, req.user.id)); // Returnează cartea actualizată
}); // Închide PATCH /carti/:id

router.delete("/:id", async (req, res) => { // DELETE /carti/:id — șterge o carte a utilizatorului
  const carte = await loadCarte(req, res); // Verifică existența și proprietatea cărții
  if (!carte) return; // Oprește dacă e 400/404

  await pool.query("DELETE FROM carti WHERE id = ? AND user_id = ?", [ // Șterge din MariaDB doar dacă aparține utilizatorului
    carte.id, // ID-ul cărții
    req.user.id, // ID-ul utilizatorului din token
  ]); // Așteaptă ștergerea
  res.status(204).end(); // Răspunde cu 204 No Content
}); // Închide DELETE /carti/:id

export default router; // Exportă routerul

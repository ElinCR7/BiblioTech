import { Router } from "express"; // Importă Router din Express
import bcrypt from "bcryptjs"; // Importă bcrypt pentru hash-uirea și verificarea parolelor
import jwt from "jsonwebtoken"; // Importă jsonwebtoken pentru emiterea token-urilor JWT
import { pool } from "../db.js"; // Importă pool-ul de conexiuni MariaDB
import { requireAuth } from "../middleware/auth.js"; // Importă middleware-ul care verifică token-ul

const router = Router(); // Creează routerul pentru /auth

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Expresie regulată simplă pentru validarea email-ului
const PAROLA_MIN = 8; // Lungimea minimă obligatorie a parolei
const BCRYPT_COST = 10; // Costul algoritmului bcrypt (salt + 2^10 runde)

// Semnează un token JWT cu id-ul și email-ul utilizatorului (fără date secrete)
function creeazaToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "2h" }
  );
}

// Elimină parola_hash din obiectul trimis către client
function userPublic(user) {
  return { id: user.id, nume: user.nume, email: user.email };
}

// POST /auth/register — creează un cont nou și întoarce token + datele publice ale utilizatorului
router.post("/register", async (req, res) => {
  const nume = String(req.body?.nume ?? "").trim(); // Curăță numele primit
  const email = String(req.body?.email ?? "").trim().toLowerCase(); // Normalizează email-ul
  const parola = String(req.body?.parola ?? ""); // Păstrează parola exact cum a fost introdusă

  if (!nume) return res.status(400).json({ error: "Numele este obligatoriu" });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: "Email invalid" });
  if (parola.length < PAROLA_MIN) {
    return res
      .status(400)
      .json({ error: `Parola trebuie să aibă minimum ${PAROLA_MIN} caractere` });
  }

  const parolaHash = await bcrypt.hash(parola, BCRYPT_COST); // Calculează hash-ul bcrypt al parolei
  try {
    const [result] = await pool.query(
      "INSERT INTO users (nume, email, parola_hash) VALUES (?, ?, ?)",
      [nume, email, parolaHash]
    );
    const user = { id: result.insertId, nume, email }; // Construiește obiectul utilizatorului nou
    res.status(201).json({ token: creeazaToken(user), user: userPublic(user) }); // Răspunde cu 201 Created
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") { // Email-ul există deja în tabela users
      return res.status(409).json({ error: "Există deja un cont cu acest email" }); // 409 Conflict
    }
    throw err; // Pasează celelalte erori către handler-ul global
  }
});

// POST /auth/login — autentifică un utilizator existent și emite un token JWT
router.post("/login", async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase(); // Normalizează email-ul
  const parola = String(req.body?.parola ?? ""); // Citește parola

  const [rows] = await pool.query(
    "SELECT id, nume, email, parola_hash FROM users WHERE email = ?",
    [email]
  );
  const user = rows[0]; // Primul rând găsit (sau undefined)

  // Același mesaj pentru email inexistent și pentru parolă greșită (nu dezvăluie ce conturi există)
  const ok = user ? await bcrypt.compare(parola, user.parola_hash) : false;
  if (!ok) {
    return res.status(401).json({ error: "Email sau parolă greșită" });
  }

  res.json({ token: creeazaToken(user), user: userPublic(user) }); // Returnează token-ul și datele publice
});

// GET /auth/me — verifică token-ul curent și întoarce utilizatorul autentificat
router.get("/me", requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT id, nume, email FROM users WHERE id = ?",
    [req.user.id]
  );
  if (rows.length === 0) { // Dacă utilizatorul a fost șters între timp
    return res.status(401).json({ error: "Utilizatorul nu mai există" });
  }
  res.json(rows[0]); // Returnează { id, nume, email }
});

export default router; // Exportă routerul de autentificare

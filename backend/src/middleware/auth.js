import jwt from "jsonwebtoken"; // Importă biblioteca pentru verificarea token-urilor JWT

// Protejează rutele private: cere antetul "Authorization: Bearer <token>"
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || ""; // Citește antetul Authorization
  const [tip, token] = header.split(" "); // Separă schema ("Bearer") de token

  if (tip !== "Bearer" || !token) { // Dacă antetul lipsește sau are format greșit
    return res.status(401).json({ error: "Autentificare necesară" }); // Refuză accesul cu 401
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET); // Verifică semnătura și expirarea token-ului
    // Singura sursă de încredere pentru id-ul utilizatorului curent
    req.user = { id: payload.sub, email: payload.email };
    next(); // Permite continuarea către ruta protejată
  } catch {
    return res.status(401).json({ error: "Token invalid sau expirat" }); // Token modificat, invalid sau expirat
  }
}

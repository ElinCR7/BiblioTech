import express from "express"; // Importă framework-ul Express
import cors from "cors"; // Importă middleware-ul CORS
import cartiRouter from "./routes/carti.js"; // Importă rutele pentru /carti
import genuriRouter from "./routes/genuri.js"; // Importă rutele pentru /genuri
import authRouter from "./routes/auth.js"; // Importă rutele de autentificare (/auth)
import { requireAuth } from "./middleware/auth.js"; // Importă middleware-ul JWT

const app = express(); // Creează instanța aplicației Express

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" })); // Permite cereri din frontend-ul Vite
app.use(express.json()); // Parsează automat corpurile JSON ale cererilor

app.get("/health", (req, res) => { // Rută publică de verificare a stării serverului
  res.json({ status: "ok" }); // Răspunde cu ok
}); // Închide /health

app.use("/auth", authRouter); // Montează rutele publice și /me pentru autentificare

// Tot ce este sub /carti cere un token JWT valid
app.use("/carti", requireAuth, cartiRouter); // Montează rutele CRUD protejate pentru cărți
app.use("/genuri", genuriRouter); // Montează ruta publică GET /genuri

app.use((req, res) => { // Handler pentru orice rută inexistentă
  res.status(404).json({ error: "Ruta nu există" }); // Răspunde cu 404
}); // Închide 404

app.use((err, req, res, next) => { // Middleware global de tratare a erorilor
  if (err.code === "ER_NO_REFERENCED_ROW_2") { // Eroare MariaDB când gen_id nu există în tabela genuri
    return res.status(400).json({ error: "Genul nu există" }); // Transformă eroarea de cheie străină în 400 Bad Request
  } // Închide if
  console.error(err); // Loghează eroarea completă în consola serverului
  const status = err.status || 500; // Folosește statusul erorii sau 500
  res.status(status).json({ error: status === 500 ? "Eroare internă" : err.message }); // Trimite răspunsul JSON
}); // Închide error handler

export default app; // Exportă aplicația pentru server.js

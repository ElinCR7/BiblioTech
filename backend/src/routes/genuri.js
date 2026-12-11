import { Router } from "express"; // Importă Router din Express
import { pool } from "../db.js"; // Importă pool-ul MariaDB

const router = Router(); // Creează routerul pentru /genuri

router.get("/", async (req, res) => { // Ruta GET /genuri — returnează toate genurile ordonate alfabetic
  const [rows] = await pool.query("SELECT id, nume FROM genuri ORDER BY nume"); // Interoghează tabela genuri
  res.json(rows); // Trimite lista de genuri ca JSON
}); // Închide GET /genuri

export default router; // Exportă routerul pentru a fi montat în app.js
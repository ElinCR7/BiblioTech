import mysql from "mysql2/promise"; // Importă driverul MySQL/MariaDB cu suport pentru async/await

export const pool = mysql.createPool({ // Creează un pool de conexiuni reutilizabile către MariaDB
  host: process.env.DB_HOST || "localhost", // Adresa serverului MariaDB (localhost în Docker)
  port: Number(process.env.DB_PORT) || 3306, // Portul expus din docker-compose.yml
  user: process.env.DB_USER || "bibliotech", // Utilizatorul aplicației (NU root)
  password: process.env.DB_PASSWORD || "", // Parola citită din backend/.env
  database: process.env.DB_NAME || "bibliotech", // Numele bazei de date
  charset: "utf8mb4", // Suport complet pentru diacritice românești și emoji
  waitForConnections: true, // Pune cererile în coadă dacă toate conexiunile sunt ocupate
  connectionLimit: 10, // Numărul maxim de conexiuni simultane în pool
}); // Închide configurarea pool-ului
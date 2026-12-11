# Stage 10: AI log

## Tools
AI Assistant / Gemini

## Conversations
Am discutat despre mutarea datelor din memoria serverului Express într-o bază de date MariaDB rulată în Docker Compose, scrierea schemei relaționale cu trei tabele (`users`, `genuri`, `carti`), migrarea tuturor celor 65 de cărți din Etapa 9 în `database/schema.sql`, conectarea backendului prin pool-ul `mysql2` cu interogări parametrizate și `LEFT JOIN`, tratarea erorii de cheie străină (`ER_NO_REFERENCED_ROW_2`) și completarea CRUD-ului în frontend prin refolosirea formularului `CarteForm` pe pagina de detaliu.

## Key requests

### 1. Configurarea MariaDB în Docker și a schemei SQL
Asked: Am cerut configurarea containerului MariaDB în `docker-compose.yml` și schema `database/schema.sql` adaptată pe tema BiblioTech (`users`, `genuri`, `carti`), împreună cu migrarea celor 65 de cărți din etapa anterioară.
Got: Am creat `docker-compose.yml` cu imaginea `mariadb:11.4`, volumul `db_data` și healthcheck, fișierul `.env.example` (și `.env` ignorat în `.gitignore`) și `database/schema.sql` cu `SET NAMES utf8mb4`, chei primare, chei străine (`ON DELETE CASCADE`, `ON DELETE SET NULL`), coloane `ENUM` și `BOOLEAN` și cele 65 de cărți inițiale asociate pe genuri.

### 2. Conectarea backendului și rescrierea rutelor pe MariaDB
Asked: Am cerut conectarea serverului Express la MariaDB și migrarea tuturor rutelor REST pe interogări SQL parametrizate.
Got: Am creat `backend/src/db.js` (pool de conexiuni) și `backend/src/routes/genuri.js` (`GET /genuri`), am actualizat `server.js` (cu `dotenv/config` și `SELECT 1` la pornire), `validation.js` (cu validare pentru `gen_id`), `routes/carti.js` (cu `LEFT JOIN genuri`, `mapCarte` pentru `Boolean(row.citita)` și parametri `?`) și `app.js` (cu tratarea `ER_NO_REFERENCED_ROW_2` ca `400`).

### 3. Refolosirea formularului și editarea/ștergerea din pagina de detaliu
Asked: Am cerut actualizarea frontendului pentru a încărca genurile din API, a afișa `gen_nume` pe cardurile 3D și pe rafturi și a permite editarea și ștergerea din `CarteDetaliuPage.jsx`.
Got: Am adăugat `fetchGenuri` în `api.js`, am rescris `CarteForm.jsx` ca formular refolosibil (`initial`, `onSubmit`, `arataStatus`, `data-testid="form-gen_id"`, `data-testid="form-citita"`), am afișat `gen_nume` în `CarteCard.jsx`, am actualizat `CartiPage.jsx` cu `Promise.all` (păstrând designul 3D și modalele) și am implementat modul de editare și ștergere în `CarteDetaliuPage.jsx` (`detail-edit`, `detail-delete`).

### 4. Rezolvarea erorilor de conexiune `.env` și resetarea volumului Docker
Asked: Am raportat eroarea `Access denied for user 'bibliotech' (using password: NO)` la pornirea backendului și faptul că nu apăreau toate cele 65 de cărți după modificarea `schema.sql`.
Got: Am creat `backend/.env` cu `DB_PASSWORD`, am salvat `schema.sql` și am rulat `docker compose down -v` urmat de `docker compose up -d` pentru a reinițializa volumul MariaDB cu toate cele 65 de cărți.

## What I learned / what did not work
Am înțeles cum funcționează persistența datelor cu volume Docker (`docker compose down` păstrează datele, iar `docker compose down -v` le șterge și rulează din nou `schema.sql`), de ce interogările parametrizate cu `?` previn SQL injection și de ce `SET NAMES utf8mb4` este necesar pentru diacritice. Am văzut și cum `BOOLEAN` din MariaDB revine ca `0`/`1` și trebuie convertit la `Boolean` în backend.
# Stage 11: AI log

## Tools
AI Assistant / Gemini

## Conversations
Am discutat despre adăugarea autentificării cu JWT (`jsonwebtoken`) și a parolelor salvate exclusiv ca hash `bcrypt` (`bcryptjs`, cost 10), separarea completă a cărților pe utilizatori pe baza regulii de proprietate (`req.user.id` din token, niciodată din corpul cererii), împărțirea celor 65 de cărți existente între doi utilizatori demo (`CristianoRonaldo` și `DogaruElin`) și construirea în React a contextului de autentificare, a rutelor private și a paginilor `/login` și `/register`, păstrând intact designul 3D și modalele BiblioTech.

## Key requests

### 1. Configurarea dependențelor backend, secretului JWT și bazei de date
Asked: Am cerut instalarea `bcryptjs` și `jsonwebtoken` în `backend/`, generarea unui `JWT_SECRET` aleator de 48 bytes hex, verificarea secretului la pornire în `server.js` și actualizarea `database/schema.sql` cu doi utilizatori demo (`cristiano@bibliotech.ro`, `elin@bibliotech.ro`, parola `parola123` ca hash bcrypt) și împărțirea celor 65 de cărți (39 la CristianoRonaldo, 26 la DogaruElin).
Got: Am instalat pachetele în `backend/`, am adăugat `JWT_SECRET` și `JWT_EXPIRES_IN=2h` în `backend/.env` și `backend/.env.example`, am adăugat verificarea de minimum 32 de caractere în `backend/src/server.js`, am actualizat tabela `users` (`nume`, `email`, `parola_hash`) și datele demo în `database/schema.sql`, apoi am resetat MariaDB cu `docker compose down -v` și `docker compose up -d`.

### 2. Middleware JWT, rutele `/auth` și regula de proprietate în `/carti`
Asked: Am cerut implementarea middleware-ului `requireAuth`, a rutelor `POST /auth/register`, `POST /auth/login` și `GET /auth/me`, protejarea rutei `/carti` în `app.js` și eliminarea completă a `DEMO_USER_ID` din `routes/carti.js`.
Got: Am creat `backend/src/middleware/auth.js` (verifică antetul `Authorization: Bearer <token>` și setează `req.user`), am creat `backend/src/routes/auth.js` (validări, hash bcrypt cost 10, `409` pe `ER_DUP_ENTRY`, mesaj identic `401` pentru email inexistent / parolă greșită și `userPublic` fără `parola_hash`), am protejat `/carti` cu `requireAuth` în `backend/src/app.js` (lăsând `/genuri` public) și am înlocuit `DEMO_USER_ID` cu `req.user.id` în toate cele 5 locuri din `backend/src/routes/carti.js`.

### 3. Contextul de autentificare, rutele private și paginile Login / Register în frontend
Asked: Am cerut actualizarea `frontend/src/api.js` (token în `localStorage` sub cheia `bibliotech_token`, antet automat `Authorization` și ieșire la 401), crearea `AuthContext.jsx`, `ProtectedRoute.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`, `AuthForm.module.css` și protejarea rutelor în `App.jsx` fără a modifica designul 3D sau CSS-urile existente ale bibliotecii.
Got: Am implementat `api.js`, `AuthContext.jsx` (cu verificare `/auth/me` la pornire și `eslint-disable-next-line react-refresh/only-export-components`), `ProtectedRoute.jsx` (păstrează `state={{ from: location }}`), `LoginPage.jsx` (cu atributele `data-testid="login-email"`, `login-password`, `login-error`, `login-submit` și conturile demo), `RegisterPage.jsx`, `AuthForm.module.css` (folosind variabilele temei BiblioTech), am înfășurat `<App />` în `<AuthProvider>` în `main.jsx`, am actualizat `App.jsx`, `Layout.jsx` (`data-testid="nav"`, `user.nume`, `data-testid="logout"`) și am adăugat discret numele utilizatorului și butonul `Ieșire` în `.navbar-actions` din `CartiPage.jsx`.

### 4. Verificare end-to-end (`npm run lint`, `curl` și MariaDB)
Asked: Am cerut verificarea lipsei erorilor de lint/build și testarea cu `curl` a tuturor cerințelor etapei, inclusiv verificarea hash-urilor `$2b$` în MariaDB și a `git status`.
Got: `npm run lint` și `npm run build` au trecut fără erori; am verificat oprirea backendului când `JWT_SECRET` e prea scurt; am testat cu `curl` răspunsurile `401` fără token și cu token invalid, separarea celor 39 de cărți ale lui CristianoRonaldo de cele 26 ale lui DogaruElin, `404` la GET/PATCH/DELETE pe o carte a altui utilizator, `401` cu mesaj identic la email inexistent/parolă greșită, `201`/`409` la `/auth/register`, și am confirmat hash-urile `$2b$10$` în MariaDB.

## What I learned / what did not work
Am înțeles de ce securitatea și regula de proprietate trebuie aplicate exclusiv pe server (nu în interfață), de ce `user_id` trebuie luat doar din token-ul JWT verificat (`req.user.id`), de ce o resursă care aparține altui utilizator trebuie să întoarcă `404` (nu `403`, ca să nu confirme existența ID-ului) și de ce mesajul de login greșit trebuie să fie identic pentru email inexistent și parolă greșită. De asemenea, am reținut compromisul stocării token-ului în `localStorage` (simplu pentru proiect, față de cookie-uri `httpOnly` în producție).

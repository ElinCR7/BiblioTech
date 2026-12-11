// Toate cererile HTTP stau aici; componentele nu apelează fetch direct.
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001"; // Adresa serverului API

const TOKEN_KEY = "bibliotech_token"; // Cheia sub care se salvează token-ul JWT în localStorage

export function getToken() { // Citește token-ul salvat în browser
  return localStorage.getItem(TOKEN_KEY); // Returnează token-ul sau null
}

export function setToken(token) { // Salvează sau șterge token-ul din localStorage
  if (token) localStorage.setItem(TOKEN_KEY, token); // Salvează token-ul la login/register
  else localStorage.removeItem(TOKEN_KEY); // Șterge token-ul la logout sau expirare
}

// AuthProvider înregistrează aici funcția de ieșire din cont pentru răspunsuri 401
let onUnauthorized = () => {};
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

// Funcție comună: adaugă token-ul automat, trimite JSON și aruncă eroare dacă răspunsul nu este 2xx
async function request(path, options = {}) {
  const token = getToken(); // Preia token-ul curent dacă utilizatorul este autentificat
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) { // Dacă serverul răspunde cu eroare (4xx / 5xx)
    const body = await res.json().catch(() => ({})); // API-ul propriu răspunde cu { error: "..." }
    // Token expirat sau invalid pe o rută protejată: ieșire automată din cont
    if (res.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }
    throw new Error(body.error || `Eroare server: ${res.status}`); // Aruncă eroarea cu mesajul serverului
  }

  return res.status === 204 ? null : res.json(); // La 204 No Content nu există corp JSON
}

// Autentificare
export function login(email, parola) { // Autentifică utilizatorul existent
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

export function register(nume, email, parola) { // Creează un cont nou
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

export function fetchMe() { // Verifică token-ul curent și returnează datele utilizatorului
  return request("/auth/me");
}

// Cărți și genuri
export function fetchCarti() { // Cere lista cărților utilizatorului autentificat
  return request("/carti"); // Trimite GET /carti
}

export function fetchCarte(id) { // Cere o singură carte după id
  return request(`/carti/${id}`); // Trimite GET /carti/:id
}

export function createCarte(carte) { // Adaugă o carte nouă pe server
  return request("/carti", { method: "POST", body: JSON.stringify(carte) }); // Trimite POST /carti
}

export function updateCarte(id, changes) { // Modifică parțial o carte existentă
  return request(`/carti/${id}`, { method: "PATCH", body: JSON.stringify(changes) }); // Trimite PATCH /carti/:id
}

export function deleteCarte(id) { // Șterge o carte de pe server
  return request(`/carti/${id}`, { method: "DELETE" }); // Trimite DELETE /carti/:id
}

export function fetchGenuri() { // Cere lista publică de genuri din MariaDB
  return request("/genuri"); // Trimite GET /genuri
}

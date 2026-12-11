export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001"; // Adresa serverului API

async function request(path, options = {}) { // Funcție comună pentru toate cererile HTTP
  const headers = { ...(options.headers || {}) }; // Copiază headerele suplimentare dacă există
  if (options.body) { // Verifică dacă cererea trimite date (POST sau PATCH)
    headers["Content-Type"] = "application/json"; // Adaugă JSON doar când există body
  } // Închide if
  const res = await fetch(`${API_URL}${path}`, { ...options, headers }); // Trimite cererea către server
  if (!res.ok) { // Dacă serverul răspunde cu eroare (4xx / 5xx)
    const body = await res.json().catch(() => ({})); // Încearcă să citească mesajul JSON de eroare
    throw new Error(body.error || `Eroare server: ${res.status}`); // Aruncă eroarea cu mesajul serverului
  } // Închide if
  return res.status === 204 ? null : res.json(); // La 204 (DELETE) nu există JSON, altfel parsează răspunsul
} // Încheie request

export function fetchCarti() { // Cere lista completă de cărți
  return request("/carti"); // Trimite GET /carti
} // Încheie fetchCarti

export function fetchCarte(id) { // Cere o singură carte după id
  return request(`/carti/${id}`); // Trimite GET /carti/:id
} // Încheie fetchCarte

export function createCarte(carte) { // Adaugă o carte nouă pe server
  return request("/carti", { method: "POST", body: JSON.stringify(carte) }); // Trimite POST /carti
} // Încheie createCarte

export function updateCarte(id, changes) { // Modifică parțial o carte existentă
  return request(`/carti/${id}`, { method: "PATCH", body: JSON.stringify(changes) }); // Trimite PATCH /carti/:id
} // Încheie updateCarte

export function deleteCarte(id) { // Șterge o carte de pe server
  return request(`/carti/${id}`, { method: "DELETE" }); // Trimite DELETE /carti/:id
} // Încheie deleteCarte

export function fetchGenuri() { // Cere lista de genuri din MariaDB (Etapa 10)
  return request("/genuri"); // Trimite GET /genuri
} // Încheie fetchGenuri
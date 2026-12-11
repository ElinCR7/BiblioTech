import { createContext, useCallback, useContext, useEffect, useState } from "react"; // Hook-uri React pentru context și stare
import * as api from "../api.js"; // Funcțiile API pentru autentificare și gestionarea token-ului

const AuthContext = createContext(null); // Contextul global de autentificare

// Ține utilizatorul curent și îl face disponibil în toată aplicația
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // Utilizatorul autentificat sau null
  const [verificare, setVerificare] = useState(Boolean(api.getToken())); // True cât timp se verifică token-ul existent la pornire

  const logout = useCallback(() => { // Închide sesiunea: șterge token-ul și resetează utilizatorul
    api.setToken(null);
    setUser(null);
  }, []);

  // La pornire: înregistrează handler-ul de 401 și verifică token-ul salvat prin /auth/me
  useEffect(() => {
    api.setUnauthorizedHandler(logout);
    if (!api.getToken()) return;
    api
      .fetchMe()
      .then(setUser)
      .catch(logout)
      .finally(() => setVerificare(false));
  }, [logout]);

  async function login(email, parola) { // Autentifică utilizatorul și salvează token-ul JWT
    const { token, user: utilizator } = await api.login(email, parola);
    api.setToken(token);
    setUser(utilizator);
  }

  async function register(nume, email, parola) { // Înregistrează un cont nou și autentifică utilizatorul
    const { token, user: utilizator } = await api.register(nume, email, parola);
    api.setToken(token);
    setUser(utilizator);
  }

  return (
    <AuthContext.Provider value={{ user, verificare, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook-ul stă lângă context; regula de lint de mai jos privește doar Fast Refresh
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth trebuie folosit în interiorul <AuthProvider>");
  return ctx;
}

import { Navigate, Outlet, useLocation } from "react-router-dom"; // Componente de rutare React Router
import { useAuth } from "./AuthContext.jsx"; // Citește starea utilizatorului curent

// Înconjoară rutele private; redirecționează la /login și reține pagina cerută
export default function ProtectedRoute() {
  const { user, verificare } = useAuth(); // Verifică dacă sesiunea este activă sau în curs de verificare
  const location = useLocation(); // Reține adresa curentă pentru revenire după autentificare

  if (verificare) return <p className="info">Se verifică sesiunea...</p>; // Așteaptă răspunsul /auth/me

  if (!user) { // Utilizator neautentificat -> trimite la /login păstrând destinația inițială
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />; // Utilizator autentificat -> randează pagina privată
}

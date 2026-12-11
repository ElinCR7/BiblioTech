import { Route, Routes } from "react-router-dom"; // Importă componentele pentru definirea rutelor
import Layout from "./components/Layout.jsx"; // Importă layout-ul comun (antet + subsol)
import ProtectedRoute from "./auth/ProtectedRoute.jsx"; // Protejează rutele private cu redirecționare la /login
import CartiPage from "./pages/CartiPage.jsx"; // Importă pagina principală cu formular și listă
import CarteDetaliuPage from "./pages/CarteDetaliuPage.jsx"; // Importă pagina de detaliu
import DesprePage from "./pages/DesprePage.jsx"; // Importă pagina de prezentare
import LoginPage from "./pages/LoginPage.jsx"; // Importă pagina de autentificare
import RegisterPage from "./pages/RegisterPage.jsx"; // Importă pagina de înregistrare
import NotFoundPage from "./pages/NotFoundPage.jsx"; // Importă pagina 404

export default function App() { // Componenta care conține doar harta rutelor
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rute publice */}
        <Route path="/despre" element={<DesprePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Rute private: doar pentru utilizatori autentificați */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<CartiPage />} />
          <Route path="/carti/:id" element={<CarteDetaliuPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

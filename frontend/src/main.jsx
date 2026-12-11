import { StrictMode } from "react"; // Activează verificările suplimentare React în dezvoltare
import { createRoot } from "react-dom/client"; // Importă funcția care montează aplicația în DOM
import { BrowserRouter } from "react-router-dom"; // Oferă contextul de rutare fără reîncărcare
import { AuthProvider } from "./auth/AuthContext.jsx"; // Oferă starea utilizatorului în toată aplicația
import App from "./App.jsx"; // Importă componenta principală cu harta rutelor
import "./index.css"; // Importă stilurile globale comune

createRoot(document.getElementById("root")).render( // Selectează #root din index.html și randează
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);

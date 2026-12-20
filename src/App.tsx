import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "@/hooks/useAuth";
import { AppRoutes } from "./app/router/routes";
import { CookieConsent } from "@/components/CookieConsent";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <CookieConsent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
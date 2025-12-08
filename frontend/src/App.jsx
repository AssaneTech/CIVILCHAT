import { Routes, Route, Navigate } from "react-router-dom";

import { useNavigate } from "react-router-dom";

// Pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import SuccessPage from "./pages/SuccessPage";


function App() {
  // Check token pour savoir si user est connecté
  //const isAuthenticated = !!localStorage.getItem("token");
  const storedAuth = localStorage.getItem("auth");
  const isAuthenticated = storedAuth ? JSON.parse(storedAuth).token : null;
 

  return (
    <Routes>
       {/* Home */}
      <Route path="/" element={ isAuthenticated ? <HomePage /> : <Navigate to="/login" replace />}/>
      {/* Auth */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
      <Route path="/success" element={<SuccessPage />} />


      {/* Page not found */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

// Petite page 404
function NotFoundPage() {
  return (
    <div className="h-screen flex items-center justify-center text-2xl">
      🚫 Page introuvable
    </div>
  );
}

export default App;

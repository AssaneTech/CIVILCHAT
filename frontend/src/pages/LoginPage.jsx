import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Mail, Lock, Loader2 } from "lucide-react";
import api from "../../api/api"; 

export default function LoginPage() {
  const { dark } = useTheme();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Restriction domaine
    if (!email.match(/^[a-zA-Z0-9._%+-]+@baolmax\.com$/)) {
      setError("❌ Only @baolmax.com email addresses are allowed");
      return;
    }

    setLoading(true);

    try {
      // 👉 utilisation de ton api.js
      const res = await api.post("/login", { email, password });

      // Sauvegarde token et user dans localStorage
      localStorage.setItem("auth", JSON.stringify({
        token: res.data.token,
        user: res.data.user,
      }));

      // Redirection
      navigate("/");
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Invalid credentials");
      } else {
        setError("Network error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`
        min-h-[100dvh] w-full flex items-center justify-center px-6
        ${dark
          ? "bg-[#050712] text-white"
          : "bg-gradient-to-br from-indigo-600 via-purple-700 to-blue-900 text-white"}
      `}
    >
      {/* CARD */}
      <div
        className={`
          w-full max-w-md rounded-3xl p-10 shadow-2xl border border-white/10
          ${dark ? "bg-[#0E0E10]/90 backdrop-blur-md" : "bg-white/10"}
        `}
      >
        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold tracking-wide">
            BAOLMAX Chat
          </h1>
          <p className="text-sm opacity-70 mt-2">
            Internal Login
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-4 text-sm text-red-400 text-center">
            ⚠️ {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* EMAIL */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-5 opacity-60" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="firstname.lastname@baolmax.com"
              required
              className={`
                w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none
                bg-[#14141A] border border-white/10
                text-white placeholder-gray-500
                focus:border-indigo-500 transition-all
              `}
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 opacity-60" />
            <input
              type="password"
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className={`
                w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none
                bg-[#14141A] border border-white/10
                text-white placeholder-gray-500
                focus:border-indigo-500 transition-all
              `}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`
              w-full py-3 rounded-xl font-semibold
              flex items-center justify-center gap-2
              bg-gradient-to-r from-indigo-600 to-purple-600
              hover:opacity-90
              transition-all duration-300
              disabled:opacity-50
            `}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin w-4 h-4" />
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        {/* LINKS */}
        <div className="text-center mt-8 text-sm space-y-3 opacity-80">
          <p
            onClick={() => navigate("/forgot-password")}
            className="cursor-pointer hover:underline"
          >
            Forgot password?
          </p>

          <p>
            No account yet?{" "}
            <span
              onClick={() => navigate("/register")}
              className="cursor-pointer hover:underline font-medium"
            >
              Create one
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

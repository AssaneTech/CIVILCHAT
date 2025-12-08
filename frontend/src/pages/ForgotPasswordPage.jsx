import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Mail, Loader2, KeyRound, Building2, ArrowLeft } from "lucide-react";
import api from "../../api/api";

export default function ForgotPasswordPage() {
  const { dark } = useTheme();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // 🛑 BAOLMAX email restriction
    if (!email.match(/^[a-zA-Z0-9._%+-]+@baolmax\.com$/)) {
      setError("Use a @baolmax.com email address");
      return;
    }

    setLoading(true);

    try {
      // 👉 utilisation de ton api.js
      const res = await api.post("/forgot-password", { email });

      // 🔥 Si l’API renvoie un resetToken → redirection immédiate
      if (res.data.resetToken) {
        navigate(`/reset-password/${res.data.resetToken}`);
        return;
      }

      setSuccess("A reset link has been sent to your email 📩");
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Something went wrong");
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
        min-h-[100dvh] w-full flex flex-col items-center justify-center px-4
        ${dark
          ? "bg-[#050712] text-white"
          : "bg-gradient-to-br from-indigo-600 via-purple-700 to-blue-900 text-white"}
      `}
    >
      {/* CARD */}
      <div
        className={`
          w-full max-w-md p-8 rounded-3xl shadow-xl
          border border-white/20 backdrop-blur-xl
          ${dark ? "bg-[#0A1020]/70" : "bg-white/10"}
        `}
      >
        {/* HEADER */}
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-2">
            <Building2 className="w-10 h-10" />
          </div>

          <h2 className="text-4xl font-extrabold tracking-wide">
            BAOLMAX Chat
          </h2>

          <p className="text-xs opacity-70 mt-1 flex justify-center gap-1">
            <KeyRound className="w-4" /> Password reset portal
          </p>
        </div>

        {/* TITLE */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold flex justify-center items-center gap-2">
            <KeyRound className="w-6 h-6" />
            Forgot password
          </h1>
          <p className="text-sm opacity-70 mt-2">
            Enter your <b>@baolmax.com</b> email
          </p>
        </div>

        {/* SUCCESS */}
        {success && (
          <div className="mb-4 text-sm text-green-400 text-center">
            {success}
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="mb-4 text-sm text-red-400 text-center">
            ⚠️ {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 w-5 opacity-60" />
            <input
              type="email"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="firstname.lastname@baolmax.com"
              required
              className={`
                w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none
                border transition-all
                ${dark
                  ? "bg-transparent text-white border-white/20 focus:border-indigo-500"
                  : "bg-white/10 text-white placeholder-white/50 border-white/20 focus:border-white"}
              `}
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`
              w-full py-3 rounded-xl font-semibold text-sm
              flex items-center justify-center gap-2
              transition-all duration-300
              ${dark
                ? "bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50"
                : "bg-white/20 hover:bg-white/30 disabled:opacity-50"}
            `}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin w-4 h-4" />
                Sending...
              </>
            ) : (
              <>
                <Mail className="w-4" />
                Send
              </>
            )}
          </button>
        </form>

        {/* BACK LINK */}
        <div
          onClick={() => navigate("/login")}
          className="text-center mt-8 text-sm opacity-90 flex justify-center gap-2 items-center cursor-pointer hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to login
        </div>
      </div>
    </div>
  );
}

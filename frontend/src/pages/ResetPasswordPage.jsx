import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Lock, Loader2 } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/api"; // 👉 utilisation de ton api.js

export default function ResetPasswordPage() {
  const { dark } = useTheme();
  const navigate = useNavigate();
  const { token } = useParams();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      // 👉 utilisation de ton api.js
      const res = await api.post(`/reset-password/${token}`, { password });

      setSuccess("Password successfully updated 🎉");

      // Auto redirect après succès
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Error resetting password");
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
        min-h-[100dvh] w-full flex items-center justify-center px-4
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
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-wide">
            Reset Password 🔐
          </h1>
          <p className="text-sm opacity-70 mt-2">Choose a new password</p>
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
          {/* NEW PASSWORD */}
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 w-5 opacity-60" />
            <input
              type="password"
              value={password}
              autoComplete="new-password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New password"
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

          {/* CONFIRM PASSWORD */}
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 w-5 opacity-60" />
            <input
              type="password"
              value={confirm}
              autoComplete="new-password"
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm password"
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

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`
              w-full py-3 rounded-xl font-semibold text-sm
              flex items-center justify-center gap-2
              ${dark
                ? "bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50"
                : "bg-white/20 hover:bg-white/30 disabled:opacity-50"}
            `}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin w-4 h-4" />
                Updating...
              </>
            ) : (
              "Reset Password"
            )}
          </button>
        </form>

        {/* BACK LINK */}
        <div
          onClick={() => navigate("/login")}
          className="text-center mt-8 text-sm opacity-90 cursor-pointer hover:underline"
        >
          Back to sign in
        </div>
      </div>
    </div>
  );
}

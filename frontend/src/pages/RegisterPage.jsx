import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Mail, Lock, User, Loader2 } from "lucide-react";
import api from "../../api/api"; 

export default function RegisterPage() {
  const { dark } = useTheme();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Restriction domaine
    if (!email.match(/^[a-zA-Z0-9._%+-]+@baolmax\.com$/)) {
      setError("You must use a @baolmax.com email address");
      return;
    }

    setLoading(true);

    try {
      // 👉 utilisation de ton api.js
      const res = await api.post("/register", {
        firstName,
        lastName,
        email,
        password,
      });

      setSuccess("🎉 Account successfully created!");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Error creating account");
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
      <div
        className={`
          w-full max-w-md p-8 rounded-3xl shadow-2xl border border-white/10
          ${dark ? "bg-[#0E0E10]/80 backdrop-blur-xl" : "bg-white/10"}
        `}
      >
        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold tracking-wide">
            BAOLMAX Chat 💬
          </h1>
          <p className="text-sm opacity-70 mt-1">
            Internal account creation
          </p>

          <p className="text-xs mt-2 opacity-80 italic">
            ⚠️ Required email domain: <b>@baolmax.com</b>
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

          {/* FIRST NAME */}
          <div className="relative">
            <User className="absolute left-3 top-2.5 w-5 opacity-60" />
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              required
              className={`
                w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none
                bg-[#14141A] border border-white/10 text-white
                placeholder-gray-400 focus:border-indigo-500 transition-all
              `}
            />
          </div>

          {/* LAST NAME */}
          <div className="relative">
            <User className="absolute left-3 top-2.5 w-5 opacity-60" />
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last name"
              required
              className={`
                w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none
                bg-[#14141A] border border-white/10 text-white
                placeholder-gray-400 focus:border-indigo-500 transition-all
              `}
            />
          </div>

          {/* EMAIL */}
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
                bg-[#14141A] border border-white/10 text-white
                placeholder-gray-400 focus:border-indigo-500 transition-all
              `}
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 w-5 opacity-60" />
            <input
              type="password"
              value={password}
              autoComplete="new-password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className={`
                w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none
                bg-[#14141A] border border-white/10 text-white
                placeholder-gray-400 focus:border-indigo-500 transition-all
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
              bg-gradient-to-r from-indigo-600 to-purple-600
              hover:opacity-90 disabled:opacity-50
              transition-all duration-300
            `}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin w-4 h-4" />
                Creating...
              </>
            ) : (
              "Create account"
            )}
          </button>
        </form>

        {/* FOOTER */}
        <div className="text-center mt-8 text-sm opacity-80">
          Already registered?{" "}
          <span
            onClick={() => navigate("/login")}
            className="cursor-pointer hover:underline font-medium"
          >
            Sign in
          </span>
        </div>
      </div>
    </div>
  );
}

import { ArrowRight, CheckCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

export default function SuccessPage({
  title = "Success 🎉",
  message = "Your action was completed successfully.",
  buttonText = "Continue",
  navigateTo = "/login",      // 👈 default target
  Icon = CheckCircle          // 👈 default icon
}) {
  const { dark } = useTheme();
  const navigate = useNavigate();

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
          w-full max-w-md rounded-3xl p-10 shadow-2xl border border-white/10
          ${dark
            ? "bg-[#0E0E10]/90 backdrop-blur-xl"
            : "bg-white/10 backdrop-blur-md"}
        `}
      >
        {/* ICON */}
        <div className="flex justify-center mb-4">
          <Icon className="w-14 h-14 text-green-400" />
        </div>

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center mb-3">
          {title}
        </h1>

        {/* MESSAGE */}
        <p className="text-center opacity-80 text-sm mb-8 leading-relaxed">
          {message}
        </p>

        {/* BUTTON */}
        <button
          onClick={() => navigate(navigateTo)}
          className={`
            w-full py-3 rounded-xl font-semibold
            flex items-center justify-center gap-2
            bg-gradient-to-r from-indigo-600 to-purple-600
            hover:opacity-90 transition-all
          `}
        >
          {buttonText}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

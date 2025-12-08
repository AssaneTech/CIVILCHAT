import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import {
  MessageCircle,
  Users,
  User,
  Settings,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();
  const { dark, toggleTheme } = useTheme();
  const handleLogout = () => {
    localStorage.removeItem("auth"); // delete the session
    navigate("/login"); // route to login
  };

  return (
    <div
      className="
        h-full w-full flex flex-col items-center py-6 space-y-6
        bg-transparent text-white
      "
    >
      {/* Avatar */}
      <div
        className="
          w-12 h-12 rounded-full flex items-center justify-center font-bold
          cursor-pointer select-none transition-transform duration-200 hover:scale-105
          border border-white/40
        "
      >
        A
      </div>

      {/* Navigation */}
      <SidebarIcon icon={<MessageCircle size={22} />} active label="Messages" />
      <SidebarIcon icon={<User size={22} />} label="Privés" />
      <SidebarIcon icon={<Users size={22} />} label="Groupes" />
      <SidebarIcon icon={<Settings size={22} />} label="Paramètres" />

      <div className="flex-1" />

      {/* Theme switch */}
      <button
        onClick={toggleTheme}
        className="
          p-2 rounded-lg hover:text-yellow-300 transition-colors
        "
      >
        {dark ? <Sun size={22} /> : <Moon size={22} />}
      </button>

      {/* Logout */}
      <SidebarIcon icon={<LogOut size={22} />} danger label="Déconnexion" onClick={handleLogout} />
    </div>
  );
}

function SidebarIcon({ icon, active, danger, label, onClick }) {
  return (
    <div className="relative group">
      <div
        onClick={onClick}
        className={`
          p-2 rounded-lg cursor-pointer transition-all duration-200
          ${active ? "text-yellow-300" : "text-white"}
          ${danger ? "hover:text-red-400" : "hover:text-yellow-300"}
        `}
      >
        {icon}
      </div>

      {label && (
        <div
          className="
            absolute left-[55px] top-1/2 -translate-y-1/2
            px-2 py-1 rounded-md text-xs whitespace-nowrap
            opacity-0 group-hover:opacity-100
            transition-all duration-200
            bg-black/80 text-white shadow-md
          "
        >
          {label}
        </div>
      )}
    </div>
  );
}

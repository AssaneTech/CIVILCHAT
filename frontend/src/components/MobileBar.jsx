import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import {
  MessageCircle,
  User,
  Users,
  Settings,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";

export default function MobileBar({ showList, setShowList }) {
  const { dark, toggleTheme } = useTheme();
  const navigate = useNavigate();
   const handleLogout = () => {
    localStorage.removeItem("auth"); // delete the session
    navigate("/login"); // route to login
  };


  return (
    <div
      className={`
        md:hidden h-[60px] border-t flex items-center justify-center shadow-md
        ${dark ? "bg-[#111114] border-[#1F1F23]" : "bg-white border-gray-300"}
      `}
    >
      <div className="flex items-center gap-4">

        {/* Messages */}
        <MobileIcon icon={<MessageCircle size={22} />} />

        {/* Private chat */}
        <MobileIcon icon={<User size={22} />} />

        {/* Groups */}
        <MobileIcon icon={<Users size={22} />} />

        {/* Settings */}
        <MobileIcon icon={<Settings size={22} />} />

        {/* Theme */}
        <button
          onClick={toggleTheme}
          className={`
            p-2 rounded-lg transition-all duration-200
            ${dark ? "hover:bg-[#2A2A30]" : "hover:bg-[#EDEDF4]"}
          `}
        >
          {dark ? <Sun size={22} /> : <Moon size={22} />}
        </button>

        {/* Logout */}
        <MobileIcon icon={<LogOut size={22} />} danger onClick={handleLogout}/>
      </div>
    </div>
  );
}

function MobileIcon({ icon, danger, onClick }) {
  const { dark } = useTheme();

  return (
    <div
    
      onClick={onClick}
      className={`
        p-2 rounded-lg cursor-pointer transition-all duration-200
        ${danger
          ? dark
            ? "hover:text-red-300"
            : "hover:text-red-500"
          : dark
            ? "hover:bg-[#2A2A30]"
            : "hover:bg-[#EDEDF4]"
        }
      `}
    >
      {icon}
    </div>
  );
}

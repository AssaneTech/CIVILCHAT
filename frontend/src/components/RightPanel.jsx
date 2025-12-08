import { useTheme } from "../context/ThemeContext";
import { Phone, Video, Bell, User, Mail, X } from "lucide-react";

export default function RightPanel({ open, onClose, user }) {
  const { dark } = useTheme();

  return (
    <div
      className={`
        h-full w-[300px] flex flex-col rounded-l-3xl
        shadow-[0_8px_30px_rgba(0,0,0,0.15)]
        transition-transform duration-500 ease-in-out
        ${dark ? "bg-[#0F0F11] text-white" : "bg-white text-black"}
        ${open ? "translate-x-0" : "translate-x-full"}
      `}
    >
      {/* HEADER */}
      <div
        className={`
          h-[65px] px-5 flex items-center justify-between
          ${dark ? "bg-[#1A1A1F]" : "bg-gray-50"}
          shadow-sm
        `}
      >
        <div className="font-semibold text-lg">Détails</div>

        {/* Bouton croix visible uniquement sur mobile/tablette */}
        <button
          className={`
            p-2 rounded-full transition-all duration-300 hover:scale-110
            ${dark ? "hover:bg-[#2A2A30]" : "hover:bg-gray-200"}
            block md:hidden
          `}
          onClick={onClose}
        >
          <X size={22} />
        </button>
      </div>

      {/* USER INFO */}
      <div className="flex flex-col items-center py-6 space-y-3">
        <div
          className={`
            w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold
            shadow-md transition-transform duration-300 hover:scale-105
            ${dark ? "bg-[#3A314B]" : "bg-[#D9D2EF]"}
          `}
        >
          {user?.avatar || "T"}
        </div>

        <div className="text-xl font-semibold">{user?.name || "Tangara"}</div>
        <div className="text-sm opacity-70">En ligne</div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-around py-4">
        <InfoAction icon={<Phone size={22} />} text="Appel" />
        <InfoAction icon={<Video size={22} />} text="Vidéo" />
        <InfoAction icon={<Bell size={22} />} text="Mute" />
      </div>

      {/* INFOS */}
      <div className="px-6 space-y-4 mt-4">
        <InfoLine
          icon={<User size={20} />}
          label="Nom"
          value={user?.name || "Tangara"}
        />
        <InfoLine
          icon={<Mail size={20} />}
          label="Email"
          value={user?.email || "tangara@gmail.com"}
        />
      </div>
    </div>
  );
}

function InfoAction({ icon, text }) {
  return (
    <div
      className={`
        flex flex-col items-center cursor-pointer
        transition-all duration-300 hover:scale-110
        text-sm
      `}
    >
      <div
        className={`
          p-3 rounded-full shadow-md
          bg-[#8A4FFF] text-white
        `}
      >
        {icon}
      </div>
      <div className="mt-2">{text}</div>
    </div>
  );
}

function InfoLine({ icon, label, value }) {
  return (
    <div
      className={`
        flex items-center gap-3 py-2 px-3 rounded-lg
        transition-all duration-300 hover:bg-gray-100 dark:hover:bg-[#1C1C22]
      `}
    >
      <div className="opacity-70">{icon}</div>
      <div className="flex flex-col">
        <div className="text-xs opacity-60">{label}</div>
        <div className="font-medium">{value}</div>
      </div>
    </div>
  );
}

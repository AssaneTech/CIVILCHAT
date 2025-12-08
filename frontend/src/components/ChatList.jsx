import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Search } from "lucide-react";

export default function ChatList() {
  const { dark } = useTheme();
  const [search, setSearch] = useState("");

  // EXEMPLE DATA
  const chats = [
    { id: 1, name: "Tangara", last: "Où en est la dalle ?", unread: 2 },
    { id: 2, name: "Génie Civil", last: "Plan radier validé", unread: 0 },
    { id: 3, name: "Fatou", last: "Merci 😊", unread: 1 },
  ];

  const filtered = chats.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className={`
        flex flex-col h-full w-full rounded-3xl overflow-hidden
        ${dark ? "bg-[#0F0F11]" : "bg-[#FFFFFF]"}
        shadow-[0_8px_30px_rgba(0,0,0,0.12)]
        transition-all duration-500
      `}
    >
      {/* ===== HEADER ===== */}
      <div
        className={`
          flex items-center gap-3 px-4 py-3 border-b
          ${dark ? "border-[#1F1F23] bg-[#15151D]" : "border-gray-200 bg-white"}
        `}
      >
        <Search
          size={18}
          className={`
            opacity-60 transition-transform duration-300
            group-hover:scale-110
          `}
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher..."
          className={`
            flex-1 text-sm outline-none rounded-md px-2 py-1
            transition-all duration-300
            ${dark
              ? "bg-[#1C1C22] text-white placeholder-gray-400 focus:ring-1 focus:ring-[#7A5CFF]"
              : "bg-gray-100 text-black placeholder-gray-500 focus:ring-1 focus:ring-[#5A3AFF]"}
          `}
        />
      </div>

      {/* ===== LIST ===== */}
      <div className="flex-1 overflow-y-auto">
        {filtered.map((chat) => (
          <div
            key={chat.id}
            className={`
              flex items-center gap-3 px-4 py-3 cursor-pointer
              transition-all duration-300
              ${dark ? "hover:bg-[#1C1C22]" : "hover:bg-gray-100"}
              group
            `}
          >
            {/* Avatar */}
            <div
              className={`
                w-11 h-11 rounded-full flex items-center justify-center font-semibold
                transition-transform duration-300 group-hover:scale-105
                ${dark ? "bg-[#3E2F55] text-white" : "bg-[#D9D2EF] text-black"}
              `}
            >
              {chat.name.charAt(0)}
            </div>

            {/* Texts */}
            <div className="flex-1">
              <div className="font-semibold text-sm truncate">{chat.name}</div>
              <div
                className={`
                  text-xs truncate transition-colors duration-300
                  ${dark ? "text-gray-400" : "text-gray-600"}
                `}
              >
                {chat.last}
              </div>
            </div>

            {/* Badge unread */}
            {chat.unread > 0 && (
              <div
                className={`
                  min-w-[24px] h-[24px] text-[11px] font-bold
                  rounded-full flex items-center justify-center
                  shadow-md transition-transform duration-300 group-hover:scale-110
                  ${dark ? "bg-[#7A5CFF] text-white" : "bg-[#5A3AFF] text-white"}
                `}
              >
                {chat.unread}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

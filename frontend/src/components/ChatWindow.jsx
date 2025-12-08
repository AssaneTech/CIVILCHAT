import { useState, useRef, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { Send, Paperclip, Smile, Mic } from "lucide-react";

export default function ChatWindow() {
  const [message, setMessage] = useState("");
  const { dark } = useTheme();
  const scrollRef = useRef(null);

  const messages = [
    { id: 1, text: "Salut Tangara, où en est le radier ?", me: false },
    { id: 2, text: "Je t’ai envoyé le plan hier soir 👍", me: true },
    { id: 3, text: "Parfait, merci 🙏", me: false },
  ];

  // AUTO SCROLL DOWN
  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  return (
    <div
      className={`
        h-full flex flex-col rounded-3xl overflow-hidden
        ${dark ? "bg-[#0E0E10] text-white" : "bg-[#F7F7F9] text-black"}
        shadow-[0_8px_30px_rgba(0,0,0,0.15)]
        transition-all duration-500
      `}
    >
      {/* HEADER */}
      <div
        className={`
          h-[65px] px-5 flex items-center justify-between border-b
          ${dark
            ? "bg-[#1A1A1F] border-[#2A2A30]"
            : "bg-white border-[#E5E5EB]"}
          shadow-sm
        `}
      >
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div
            className={`
              w-11 h-11 rounded-full font-bold flex items-center justify-center
              transition-transform duration-300 hover:scale-105
              ${dark ? "bg-[#3A314B]" : "bg-[#D9D2EF]"}
            `}
          >
            T
          </div>

          {/* Infos */}
          <div>
            <div className="font-semibold text-base">Tangara</div>
            <div className="text-xs opacity-70">En ligne</div>
          </div>
        </div>
      </div>

      {/* MESSAGES */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-5 space-y-4"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`
              max-w-[75%] px-4 py-2 rounded-2xl shadow-md leading-relaxed
              transition-all duration-300
              ${msg.me
                ? dark
                  ? "ml-auto bg-gradient-to-br from-[#4A3F60] to-[#2D2736] text-white"
                  : "ml-auto bg-gradient-to-br from-[#EBDFFF] to-[#D9C9FF] text-black"
                : dark
                  ? "bg-[#1E1E23] text-[#EDEDEF]"
                  : "bg-white text-black"}
            `}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div
        className={`
          h-[75px] flex items-center gap-3 px-5 border-t
          ${dark
            ? "border-[#2A2A30] bg-[#1A1A1F]"
            : "border-[#E5E5EB] bg-white"}
        `}
      >
        {/* EMOJI */}
        <button
          className={`
            p-2 rounded-full transition-all duration-300
            hover:scale-110
            ${dark ? "hover:bg-[#2A2A30]" : "hover:bg-[#EEEFF5]"}
          `}
        >
          <Smile size={22} />
        </button>

        {/* INPUT */}
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Écrire un message..."
          className={`
            flex-1 px-4 py-2 rounded-full border outline-none text-sm
            focus:ring-2 focus:ring-[#8A4FFF] transition-all duration-300
            ${dark
              ? "border-[#3A3A45] bg-[#2A2A30] text-white placeholder-gray-400"
              : "border-[#D7D7E0] bg-[#F8F8FB] text-black placeholder-gray-500"}
          `}
        />

        {/* ATTACHMENT */}
        <button
          className={`
            p-2 rounded-full transition-all duration-300
            hover:scale-110
            ${dark ? "hover:bg-[#2A2A30]" : "hover:bg-[#EEEFF5]"}
          `}
        >
          <Paperclip size={22} />
        </button>

        {/* MICROPHONE */}
        <button
          className={`
            p-2 rounded-full transition-all duration-300
            hover:scale-110
            ${dark ? "hover:bg-[#2A2A30]" : "hover:bg-[#EEEFF5]"}
          `}
        >
          <Mic size={22} />
        </button>

        {/* SEND */}
        <button
          className={`
            p-2 rounded-full transition-all duration-300
            bg-[#8A4FFF] hover:bg-[#9E68FF] shadow-lg text-white
            hover:scale-110
          `}
        >
          <Send size={22} />
        </button>
      </div>
    </div>
  );
}

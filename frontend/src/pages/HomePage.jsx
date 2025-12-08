import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

import Sidebar from "../components/Sidebar";
import ChatList from "../components/ChatList";
import ChatWindow from "../components/ChatWindow";
import MobileBar from "../components/MobileBar";
import RightPanel from "../components/RightPanel";

export default function HomePage() {
  const { dark } = useTheme();

  const [showList, setShowList] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  const openRightPanel = (user) => {
    setCurrentUser(user);
    setShowRight(true);
  };

  return (
    <div
      className={`
        flex flex-col
        min-h-[100dvh] w-full
        ${dark ? "bg-black text-white" : "bg-[#E9F0FF] text-black"}
      `}
    >
      {/* ================= HEADER ================= */}
      <header
        className={`
          w-full h-[65px] flex items-center justify-center
          border-b
          font-bold tracking-wide text-xl uppercase
          shadow-[0_2px_10px_rgba(0,0,0,0.3)]
          ${dark
            ? "bg-[#0A0A0A] border-[#222]"
            : "bg-white border-[#DDD]"}
        `}
      >
        <span
          className={`
            ${dark ? "text-white" : "text-[#1A1A1A]"}
            drop-shadow-[0_0_8px_rgba(255,255,255,0.15)]
          `}
        >
          BAOLMAX <span className="opacity-80">Chat 💬</span>
        </span>
      </header>

      {/* ================= DESKTOP ================= */}
      <div
        className={`
          hidden md:flex flex-1
          max-w-7xl mx-auto my-4
          rounded-3xl p-6 gap-6
          shadow-[0_8px_40px_rgba(0,0,0,0.25)]
          bg-gradient-to-br
          ${dark
            ? "from-[#0F2027] via-[#203A43] to-[#2C5364]"
            : "from-[#6a11cb] via-[#2575fc] to-[#00c6ff]"}
        `}
      >
        {/* SIDEBAR */}
        <div
          className={`
            w-[70px] lg:w-[80px] rounded-2xl py-6 border border-white/20
            ${dark ? "bg-white/5 backdrop-blur-lg" : "bg-white/20"}
          `}
        >
          <Sidebar />
        </div>

        {/* MAIN AREA */}
        <div className="flex-1 flex gap-6">
          {/* CHAT LIST */}
          <div
            className={`
              hidden lg:block w-[280px]
              rounded-2xl overflow-hidden border border-white/20
              ${dark ? "bg-white/5 backdrop-blur-lg" : "bg-white"}
            `}
          >
            <ChatList />
          </div>

          {/* CHAT WINDOW */}
          <div
            className={`
              flex-1 rounded-2xl overflow-hidden border border-white/20
              ${dark ? "bg-white/5 backdrop-blur-lg" : "bg-white"}
            `}
          >
            <ChatWindow onUserClick={openRightPanel} />
          </div>

          {/* RIGHT PANEL */}
          {showRight && (
            <div
              className={`
                hidden lg:block w-[280px] rounded-2xl overflow-hidden border border-white/20
                ${dark ? "bg-white/5 backdrop-blur-lg" : "bg-white"}
              `}
            >
              <RightPanel
                open={showRight}
                onClose={() => setShowRight(false)}
                user={currentUser}
              />
            </div>
          )}
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div
        className={`
          flex md:hidden flex-col w-full
          ${dark ? "bg-black" : "bg-[#011353]"}
        `}
      >
        {/* CHAT AREA */}
        <div
          className="relative overflow-hidden"
          style={{ height: "calc(100dvh - 65px)" }}
        >
          {/* MAIN CHAT */}
          {!showList && !showRight && (
            <ChatWindow onUserClick={openRightPanel} />
          )}

          {/* LEFT PANEL (Chat List) */}
          <div
            className={`
              absolute inset-0 z-30
              transform transition-transform duration-300
              ${showList ? "translate-x-0" : "-translate-x-full"}
              rounded-xl overflow-hidden
              ${dark ? "bg-[#0E0E10]" : "bg-white"}
            `}
          >
            <ChatList />
          </div>

          {/* RIGHT PANEL (User Info) */}
          <div
            className={`
              absolute inset-0 z-30
              transform transition-transform duration-300
              ${showRight ? "translate-x-0" : "translate-x-full"}
              rounded-xl overflow-hidden
              ${dark ? "bg-[#0E0E10]" : "bg-white"}
            `}
          >
            <RightPanel
              open={showRight}
              onClose={() => setShowRight(false)}
              user={currentUser}
            />
          </div>

          {/* DARK BACKDROP */}
          {(showList || showRight) && (
            <div
              className="absolute inset-0 bg-black/40 z-20 backdrop-blur-sm"
              onClick={() => {
                setShowList(false);
                setShowRight(false);
              }}
            />
          )}
        </div>

        {/* BOTTOM NAV BAR */}
        <div
          className={`
            h-[65px]
            w-full
            border-t border-white/20
            ${dark ? "bg-[#0A0A0A]" : "bg-white"}
            flex items-center justify-center
          `}
        >
          <MobileBar showList={showList} setShowList={setShowList} />
        </div>
      </div>
    </div>
  );
}

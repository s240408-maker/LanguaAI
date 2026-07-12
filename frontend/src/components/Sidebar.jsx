import { Link, useLocation } from "react-router-dom";
import {
  Home,
  MessageSquare,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
} from "lucide-react";

function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: <Home size={20} /> },
    { name: "Chat", path: "/chat", icon: <MessageSquare size={20} /> },
    { name: "Vocabulary", path: "/vocabulary", icon: <BookOpen size={20} /> },
    { name: "Progress", path: "/progress", icon: <BarChart3 size={20} /> },
    { name: "Badges", path: "/badges", icon: <Trophy size={20} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="w-72 h-screen bg-blue-950 text-white flex flex-col shadow-2xl border-r border-blue-800">

      {/* Logo */}

      <div className="p-7 border-b border-blue-800">

        <h1 className="text-3xl font-bold text-cyan-400">
          🎤 LanguaAI
        </h1>

        <p className="text-blue-300 text-sm mt-2">
          AI English Speaking Tutor
        </p>

      </div>


      {/* Menu */}

      <div className="flex-1 p-4">

        {menu.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 p-4 rounded-xl mb-3 transition-all duration-300 ${
              location.pathname === item.path
                ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30"
                : "text-blue-200 hover:bg-blue-900 hover:text-cyan-300"
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </Link>

        ))}

      </div>


      {/* Bottom Card */}

      <div className="p-5 border-t border-blue-800">

        <div className="bg-blue-900 rounded-2xl p-5 shadow-lg border border-blue-800">

          <p className="text-blue-300">
            Current Level
          </p>

          <h2 className="text-4xl font-bold text-cyan-400 mt-2">
            1
          </h2>


          <div className="mt-5">

            <div className="flex justify-between text-sm text-blue-300 mb-2">
              <span>XP Progress</span>
              <span>120 / 500</span>
            </div>


            <div className="w-full bg-blue-800 rounded-full h-2">

              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full"
                style={{ width: "24%" }}
              ></div>

            </div>

          </div>


          <p className="mt-5 text-cyan-400 font-medium">
            🔥 1 Day Streak
          </p>


        </div>

      </div>

    </div>
  );
}

export default Sidebar;
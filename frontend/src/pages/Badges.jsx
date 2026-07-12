import { useState } from "react";
import Sidebar from "../components/Sidebar";

function Badges() {
  const [filter, setFilter] = useState("all");

  const badges = [
    {
      title: "First Conversation",
      icon: "🎤",
      earned: true,
      description: "Completed your first conversation.",
    },
    {
      title: "English Explorer",
      icon: "🌍",
      earned: true,
      description: "Practiced English with AI.",
    },
    {
      title: "Vocabulary Builder",
      icon: "📚",
      earned: true,
      description: "Learned your first vocabulary words.",
    },
    {
      title: "10 Conversations",
      icon: "💬",
      earned: false,
      description: "Complete 10 conversations.",
    },
    {
      title: "100 Words Spoken",
      icon: "📝",
      earned: false,
      description: "Speak 100 words.",
    },
    {
      title: "7 Day Streak",
      icon: "🔥",
      earned: false,
      description: "Practice for 7 consecutive days.",
    },
    {
      title: "Grammar Master",
      icon: "✅",
      earned: false,
      description: "Reach 95% grammar accuracy.",
    },
    {
      title: "AI Champion",
      icon: "🏆",
      earned: false,
      description: "Reach 1000 XP.",
    },
  ];

  const filteredBadges =
    filter === "all"
      ? badges
      : badges.filter((badge) =>
          filter === "earned" ? badge.earned : !badge.earned
        );

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-black">

      <Sidebar />

      <div className="flex-1 overflow-y-auto p-8">

        <h1 className="text-4xl font-bold text-white">
          🏅 Achievements
        </h1>

        <p className="text-blue-300 mt-2">
          Unlock badges as you improve your English.
        </p>


        {/* Filter Buttons */}

        <div className="flex gap-4 mt-8">

          {["all", "earned", "locked"].map((item) => (

            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-5 py-2 rounded-xl font-semibold capitalize transition ${
                filter === item
                  ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30"
                  : "bg-blue-900 text-blue-200 hover:bg-blue-800"
              }`}
            >
              {item}
            </button>

          ))}

        </div>


        {/* Badge Grid */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">

          {filteredBadges.map((badge, index) => (

            <div
              key={index}
              className={`rounded-2xl shadow-xl p-6 transition hover:scale-105 ${
                badge.earned
                  ? "bg-blue-900 border-2 border-cyan-400 shadow-cyan-500/20"
                  : "bg-blue-950 opacity-70 border border-blue-800"
              }`}
            >

              <div className="text-6xl text-center">
                {badge.icon}
              </div>


              <h2 className="text-xl font-bold text-white text-center mt-4">
                {badge.title}
              </h2>


              <p className="text-blue-300 text-center mt-3">
                {badge.description}
              </p>


              <div className="mt-6 text-center">

                {badge.earned ? (

                  <button
                    onClick={() =>
                      alert(
                        `🎉 Congratulations!\n\nYou have earned the "${badge.title}" badge.`
                      )
                    }
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-4 py-2 rounded-full transition shadow-lg"
                  >
                    Earned
                  </button>

                ) : (

                  <button
                    onClick={() =>
                      alert(
                        `🔒 This badge is locked.\n\n${badge.description}`
                      )
                    }
                    className="bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded-full transition"
                  >
                    Locked
                  </button>

                )}

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Badges;
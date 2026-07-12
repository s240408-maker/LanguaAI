import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";
import supabase from "../config/supabase";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalChats: 0,
    totalWords: 0,
    xp: 0,
    streak: 0,
  });


  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        navigate("/login");
        return;
      }

      fetch("http://localhost:5000/dashboard")
        .then((res) => res.json())
        .then((data) => setStats(data))
        .catch((err) => console.error(err));
    };

    checkUser();
  }, [navigate]);


  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-black">

      <Sidebar />


      <div className="flex-1 p-8 overflow-y-auto">


        <h1 className="text-4xl font-bold text-white">
          👋 Welcome to LanguaAI
        </h1>


        <p className="text-blue-300 mt-2">
          Track your English learning progress.
        </p>



        {/* Stats Cards */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">


          <StatsCard
            title="Total Chats"
            value={stats.totalChats}
            icon="💬"
            color="text-cyan-400"
          />


          <StatsCard
            title="Words Spoken"
            value={stats.totalWords}
            icon="📚"
            color="text-blue-400"
          />


          <StatsCard
            title="XP Points"
            value={stats.xp}
            icon="⭐"
            color="text-cyan-300"
          />


          <StatsCard
            title="Day Streak"
            value={stats.streak}
            icon="🔥"
            color="text-blue-300"
          />


        </div>



        {/* Daily Challenge */}


        <div className="bg-blue-900 rounded-2xl shadow-xl p-8 mt-8 border border-blue-800">


          <h2 className="text-2xl font-bold text-white">
            🎯 Daily Challenge
          </h2>


          <p className="text-blue-300 mt-3">
            Describe your favorite movie, book, or hobby for one minute.
          </p>



          <button
            onClick={() => navigate("/chat")}
            className="mt-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-3 rounded-xl transition shadow-lg"
          >
            Start Speaking Challenge
          </button>


        </div>




        {/* Progress Overview */}


        <div className="bg-blue-900 rounded-2xl shadow-xl p-8 mt-8 border border-blue-800">


          <h2 className="text-2xl font-bold text-white">
            📈 Progress Overview
          </h2>



          <div className="mt-6 space-y-6">


            <ProgressBar
              title="Grammar"
              percentage="85%"
              width="85%"
              color="bg-gradient-to-r from-blue-500 to-cyan-400"
            />


            <ProgressBar
              title="Vocabulary"
              percentage="70%"
              width="70%"
              color="bg-gradient-to-r from-cyan-500 to-blue-500"
            />


            <ProgressBar
              title="Speaking"
              percentage="80%"
              width="80%"
              color="bg-gradient-to-r from-blue-400 to-cyan-500"
            />


          </div>


        </div>


      </div>


    </div>
  );
}



function ProgressBar({ title, percentage, width, color }) {

  return (

    <div>


      <div className="flex justify-between">

        <span className="text-blue-200">
          {title}
        </span>


        <span className="font-semibold text-white">
          {percentage}
        </span>

      </div>



      <div className="w-full bg-blue-800 rounded-full h-3 mt-2">


        <div
          className={`${color} h-3 rounded-full`}
          style={{ width }}
        />


      </div>


    </div>

  );
}


export default Dashboard;
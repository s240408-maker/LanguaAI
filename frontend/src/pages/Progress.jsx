import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Progress() {
  const [stats, setStats] = useState({
    totalChats: 0,
    totalWords: 0,
    xp: 0,
    streak: 0,
  });


  useEffect(() => {
    fetch("http://localhost:5000/dashboard")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(console.error);
  }, []);


  const grammar = Math.min(100, 60 + stats.totalChats * 2);
  const vocabulary = Math.min(100, 50 + stats.totalWords / 5);
  const speaking = Math.min(100, 55 + stats.totalChats * 3);



  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-black">


      <Sidebar />



      <div className="flex-1 overflow-y-auto p-8">



        <h1 className="text-4xl font-bold text-white">
          📈 Learning Progress
        </h1>


        <p className="text-blue-300 mt-2">
          Track your English speaking journey.
        </p>





        {/* Cards */}


        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">



          <ProgressCard
            title="💬 Chats"
            value={stats.totalChats}
          />


          <ProgressCard
            title="📚 Words"
            value={stats.totalWords}
          />


          <ProgressCard
            title="⭐ XP"
            value={stats.xp}
          />


          <ProgressCard
            title="🔥 Streak"
            value={stats.streak}
          />


        </div>






        {/* Progress */}



        <div className="bg-blue-900 border border-blue-800 rounded-2xl shadow-xl p-8 mt-8">


          <h2 className="text-2xl font-bold text-white">
            Overall Progress
          </h2>





          <ProgressBar
            title="Grammar"
            value={grammar}
          />

          <ProgressBar
            title="Vocabulary"
            value={vocabulary}
          />

          <ProgressBar
            title="Speaking"
            value={speaking}
          />



        </div>







        {/* Weekly Activity */}



        <div className="bg-blue-900 border border-blue-800 rounded-2xl shadow-xl p-8 mt-8">


          <h2 className="text-2xl font-bold text-white">
            📅 Weekly Activity
          </h2>



          <div className="grid grid-cols-7 gap-4 mt-8">



            {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((day) => (


              <div
                key={day}
                className="bg-blue-800 border border-blue-700 rounded-xl p-4 text-center hover:border-cyan-400 transition"
              >


                <h3 className="font-bold text-white">
                  {day}
                </h3>


                <p className="text-2xl mt-3">
                  ✅
                </p>


              </div>



            ))}



          </div>



        </div>





      </div>


    </div>
  );
}






function ProgressCard({ title, value }) {

  return (

    <div className="bg-blue-900 border border-blue-800 rounded-2xl shadow-lg p-6 hover:border-cyan-400 transition">


      <p className="text-blue-300">
        {title}
      </p>


      <h2 className="text-4xl font-bold text-cyan-400 mt-2">
        {value}
      </h2>


    </div>

  );

}






function ProgressBar({ title, value }) {

  return (

    <div className="mt-8">


      <div className="flex justify-between text-blue-200">

        <span>
          {title}
        </span>


        <span>
          {value.toFixed(0)}%
        </span>


      </div>




      <div className="w-full bg-blue-800 rounded-full h-3 mt-2">


        <div
          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-3 rounded-full"
          style={{ width: `${value}%` }}
        />



      </div>



    </div>

  );

}



export default Progress;
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import supabase from "../config/supabase";

function Settings() {
  const navigate = useNavigate();

  const [voice, setVoice] = useState("Female");
  const [theme, setTheme] = useState("Blue");

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");


  useEffect(() => {
    const getUser = async () => {

      const {
        data: { user },
      } = await supabase.auth.getUser();


      if (user) {
        setUserEmail(user.email);
        setUserName(user.email.split("@")[0]);
      }

    };

    getUser();

  }, []);



  const handleLogout = async () => {

    const { error } = await supabase.auth.signOut();


    if (error) {
      alert(error.message);
      return;
    }


    alert("✅ Logged out successfully!");

    navigate("/login");

  };




  return (

    <div className="flex h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-black">


      <Sidebar />



      <div className="flex-1 overflow-y-auto p-8">



        <h1 className="text-4xl font-bold text-white">
          ⚙️ Settings
        </h1>


        <p className="text-blue-300 mt-2">
          Customize your LanguaAI experience.
        </p>





        {/* Profile */}


        <div className="bg-blue-900 border border-blue-800 rounded-2xl shadow-xl p-6 mt-8">


          <h2 className="text-2xl font-bold text-cyan-400">
            👤 Profile
          </h2>



          <div className="mt-6 space-y-3 text-blue-200">


            <p>
              <strong className="text-white">Name:</strong> {userName}
            </p>


            <p>
              <strong className="text-white">Email:</strong> {userEmail}
            </p>


            <p>
              <strong className="text-white">Level:</strong> Beginner
            </p>


            <p>
              <strong className="text-white">XP:</strong> Based on your conversations
            </p>



          </div>


        </div>






        {/* Voice */}



        <div className="bg-blue-900 border border-blue-800 rounded-2xl shadow-xl p-6 mt-6">


          <h2 className="text-2xl font-bold text-cyan-400">
            🎤 AI Voice
          </h2>



          <select
            value={voice}
            onChange={(e) => setVoice(e.target.value)}
            className="mt-4 w-full bg-blue-950 border border-blue-700 text-white rounded-xl p-3 focus:ring-2 focus:ring-cyan-400"
          >

            <option>Female</option>

            <option>Male</option>

          </select>



        </div>







        {/* Theme */}



        <div className="bg-blue-900 border border-blue-800 rounded-2xl shadow-xl p-6 mt-6">


          <h2 className="text-2xl font-bold text-cyan-400">
            🎨 Theme
          </h2>



          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="mt-4 w-full bg-blue-950 border border-blue-700 text-white rounded-xl p-3 focus:ring-2 focus:ring-cyan-400"
          >

            <option>Blue</option>

            <option>Dark (Coming Soon)</option>

          </select>



        </div>







        {/* About */}



        <div className="bg-blue-900 border border-blue-800 rounded-2xl shadow-xl p-6 mt-6">


          <h2 className="text-2xl font-bold text-cyan-400">
            ℹ️ About LanguaAI
          </h2>



          <p className="mt-4 text-blue-200 leading-7">

            LanguaAI is an AI-powered English speaking tutor that helps users
            improve their communication skills using voice conversations,
            grammar correction, vocabulary learning, and progress tracking.

          </p>



        </div>







        {/* Logout */}



        <div className="mt-8 flex justify-end">


          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition"
          >

            🚪 Logout

          </button>



        </div>





      </div>



    </div>

  );
}


export default Settings;
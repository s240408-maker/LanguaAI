import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, LogIn } from "lucide-react";
import supabase from "../config/supabase";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);


  const handleLogin = async (e) => {
    e.preventDefault();


    if (!email.trim() || !password.trim()) {
      alert("Please fill in all fields.");
      return;
    }


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }


    if (password.length < 8) {
      alert("Password must be at least 8 characters long.");
      return;
    }


    setLoading(true);


    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });


    setLoading(false);


    if (error) {
      alert("❌ " + error.message);
      return;
    }


    alert("✅ Login Successful!");

    navigate("/dashboard");
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-black flex items-center justify-center p-6">


      <div className="bg-blue-900/90 backdrop-blur-md border border-blue-800 shadow-2xl rounded-3xl w-full max-w-md p-10">



        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 transition"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>




        <div className="text-center">


          <h1 className="text-4xl font-bold text-cyan-400">
            🎤 LanguaAI
          </h1>


          <p className="text-blue-300 mt-2">
            AI Powered English Speaking Tutor
          </p>


        </div>





        <form onSubmit={handleLogin} className="mt-8">



          <label className="font-semibold text-blue-100">
            Email
          </label>


          <input
            type="email"
            placeholder="Enter your email"
            className="w-full bg-blue-950 border border-blue-700 text-white placeholder-blue-400 rounded-xl p-3 mt-2 mb-5 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />





          <label className="font-semibold text-blue-100">
            Password
          </label>



          <input
            type="password"
            placeholder="Enter your password"
            className="w-full bg-blue-950 border border-blue-700 text-white placeholder-blue-400 rounded-xl p-3 mt-2 mb-6 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />





          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
          >

            <LogIn size={20} />

            {loading ? "Logging in..." : "Login"}

          </button>




        </form>




        <p className="text-center text-blue-300 mt-6 text-sm">
          Login using your registered Supabase account.
        </p>



      </div>



    </div>
  );
}

export default Login;
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="flex justify-between items-center px-10 py-6 bg-blue-950/80 backdrop-blur-md shadow-lg border-b border-blue-800">

      <h1
        onClick={() => navigate("/")}
        className="text-3xl font-bold text-white cursor-pointer hover:text-blue-300 transition duration-300"
      >
        🌍 LanguaAI
      </h1>

      <div className="space-x-6">

        <button
          onClick={() => navigate("/")}
          className="text-white hover:text-cyan-300 transition duration-300 font-medium"
        >
          Home
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="text-white hover:text-cyan-300 transition duration-300 font-medium"
        >
          Dashboard
        </button>

        <button
          onClick={() => navigate("/login")}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2 rounded-lg shadow-md hover:from-blue-600 hover:to-cyan-600 transition duration-300 font-semibold"
        >
          Login
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
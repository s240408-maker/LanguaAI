import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col items-center justify-center text-center mt-24 px-6">


      <h2 className="text-6xl font-extrabold text-white">

        Practice Languages
        <br />

        <span className="text-cyan-400">
          with Your AI Tutor
        </span>

      </h2>



      <p className="mt-6 text-xl text-blue-200 max-w-2xl">

        Speak naturally, receive instant grammar corrections,
        improve vocabulary, and build confidence through
        real conversations with AI.

      </p>





      <div className="mt-10 flex gap-6">



        <button

          onClick={() => navigate("/chat")}

          className="
          bg-gradient-to-r from-blue-500 to-cyan-500
          hover:from-blue-600 hover:to-cyan-600
          text-white
          px-8
          py-4
          rounded-xl
          shadow-lg
          shadow-blue-500/30
          transition
          hover:scale-105
          "

        >

          🎤 Start Speaking

        </button>





        <button

          onClick={() => navigate("/dashboard")}

          className="
          border border-cyan-400
          text-white
          px-8
          py-4
          rounded-xl
          hover:bg-cyan-400
          hover:text-blue-950
          transition
          "

        >

          Explore Features

        </button>



      </div>




    </section>
  );
}

export default Hero;
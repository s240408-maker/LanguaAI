import { Link } from "react-router-dom";
import {
  Mic,
  Brain,
  BookOpen,
  BarChart3,
  ArrowRight,
} from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-black">


      {/* Navbar */}

      <nav className="bg-blue-950/80 backdrop-blur-md border-b border-blue-800 px-10 py-5 flex justify-between items-center">


        <div>

          <h1 className="text-3xl font-bold text-cyan-400">
            🎤 LanguaAI
          </h1>

          <p className="text-blue-300 text-sm">
            AI Powered English Speaking Tutor
          </p>

        </div>



        <div className="flex gap-4">


          <Link
            to="/login"
            className="border border-cyan-400 text-cyan-300 hover:bg-blue-900 px-6 py-3 rounded-xl transition"
          >
            Login
          </Link>


          <Link
            to="/login"
            className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-3 rounded-xl transition shadow-lg"
          >
            Start Learning
          </Link>


        </div>


      </nav>



      {/* Hero */}


      <section className="max-w-7xl mx-auto px-10 py-20">


        <div className="grid lg:grid-cols-2 gap-16 items-center">


          <div>


            <h1 className="text-6xl font-bold text-white leading-tight">

              Improve Your English

              <span className="text-cyan-400">
                {" "}With AI
              </span>

            </h1>



            <p className="text-blue-200 text-xl mt-8 leading-8">

              Practice speaking English naturally with LanguaAI.
              Receive instant grammar corrections, vocabulary suggestions,
              AI-powered conversations, and track your learning progress.

            </p>



            <div className="flex gap-5 mt-10">


              <Link
                to="/login"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-4 rounded-xl flex items-center gap-2 text-lg shadow-lg"
              >
                Start Speaking
                <ArrowRight size={20} />
              </Link>



              <Link
                to="/login"
                className="bg-blue-900 border border-blue-700 hover:border-cyan-400 text-white px-8 py-4 rounded-xl text-lg"
              >
                Dashboard
              </Link>


            </div>


          </div>




          {/* Chat Preview */}


          <div className="bg-blue-900 border border-blue-800 rounded-3xl shadow-xl p-10">


            <div className="space-y-5">


              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl p-5 w-fit ml-auto">
                Hello! I want to improve my English.
              </div>



              <div className="bg-blue-800 text-blue-100 rounded-2xl p-5 w-fit">
                Great! Let's start with a simple conversation.
              </div>



              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl p-5 w-fit ml-auto">
                I likes reading books.
              </div>



              <div className="bg-blue-800 text-blue-100 rounded-2xl p-5 w-fit">

                Correct sentence:
                <br />
                "I like reading books."
                <br />
                <br />
                Excellent! Keep practicing.

              </div>


            </div>


          </div>


        </div>


      </section>





      {/* Features */}


      <section className="max-w-7xl mx-auto px-10 pb-20">


        <h2 className="text-4xl font-bold text-center text-white">
          Features
        </h2>



        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">



          {[
            {
              icon: <Mic size={50}/>,
              title:"Voice Practice",
              text:"Talk naturally with AI using speech recognition."
            },
            {
              icon:<Brain size={50}/>,
              title:"AI Tutor",
              text:"Instant grammar correction and conversation practice."
            },
            {
              icon:<BookOpen size={50}/>,
              title:"Vocabulary",
              text:"Learn and revise new English words."
            },
            {
              icon:<BarChart3 size={50}/>,
              title:"Progress Tracking",
              text:"Monitor chats, XP, streaks and learning progress."
            }
          ].map((feature,index)=>(


            <div
              key={index}
              className="bg-blue-900 border border-blue-800 rounded-2xl shadow-lg p-8 text-center hover:border-cyan-400 hover:scale-105 transition"
            >


              <div className="text-cyan-400 flex justify-center">
                {feature.icon}
              </div>


              <h3 className="text-2xl font-bold mt-6 text-white">
                {feature.title}
              </h3>


              <p className="text-blue-300 mt-4">
                {feature.text}
              </p>


            </div>


          ))}


        </div>


      </section>




      {/* Footer */}


      <footer className="bg-blue-950 border-t border-blue-800 py-8 text-center text-blue-300">

        © 2026 LanguaAI | AI Powered English Speaking Tutor

      </footer>



    </div>
  );
}

export default Home;
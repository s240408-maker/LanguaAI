import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Vocabulary() {
  const [search, setSearch] = useState("");
  const [words, setWords] = useState([]);


  useEffect(() => {

    setWords([
      {
        word: "Convivial",
        meaning: "Friendly and lively.",
        example: "She is a convivial host."
      },
      {
        word: "Enthusiastic",
        meaning: "Having great excitement.",
        example: "I am enthusiastic about learning English."
      },
      {
        word: "Fluent",
        meaning: "Able to speak smoothly.",
        example: "She speaks English fluently."
      }
    ]);

  }, []);



  const filtered = words.filter((item) =>
    item.word.toLowerCase().includes(search.toLowerCase())
  );



  return (

    <div className="flex h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-black">


      <Sidebar />



      <div className="flex-1 p-8 overflow-y-auto">



        <h1 className="text-4xl font-bold text-white">
          📚 Vocabulary Notebook
        </h1>



        <p className="text-blue-300 mt-2">
          Save and revise your English vocabulary.
        </p>





        <input
          type="text"
          placeholder="Search a word..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mt-6 p-4 rounded-xl bg-blue-900 border border-blue-700 text-white placeholder-blue-400 outline-none focus:ring-2 focus:ring-cyan-400"
        />






        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">



          {filtered.map((item, index) => (



            <div
              key={index}
              className="bg-blue-900 border border-blue-800 rounded-2xl shadow-xl p-6 hover:border-cyan-400 hover:scale-105 transition"
            >



              <h2 className="text-2xl font-bold text-cyan-400">
                {item.word}
              </h2>




              <p className="mt-4 text-blue-200">

                <strong className="text-white">
                  Meaning:
                </strong>

                <br />

                {item.meaning}

              </p>




              <p className="mt-4 text-blue-300 italic">

                "{item.example}"

              </p>






              <button
                onClick={() =>
                  setWords(words.filter((_, i) => i !== index))
                }
                className="mt-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg transition shadow-lg"
              >

                Delete

              </button>




            </div>



          ))}



        </div>





      </div>



    </div>

  );
}


export default Vocabulary;
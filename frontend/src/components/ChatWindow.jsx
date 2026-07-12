import VoiceButton from "./VoiceButton";

function ChatWindow({
  messages,
  loading,
  startListening,
  input,
  setInput,
  sendMessage,
}) {
  return (
    <div className="flex-1 bg-gradient-to-br from-blue-950 via-blue-900 to-black flex flex-col">


      {/* Header */}

      <div className="h-20 bg-blue-950/80 backdrop-blur-md border-b border-blue-800 flex items-center justify-between px-8 shadow-lg">


        <div>

          <h1 className="text-3xl font-bold text-white">
            🎤 Voice Chat
          </h1>


          <p className="text-blue-300">
            Practice English with LanguaAI
          </p>


        </div>



        <VoiceButton startListening={startListening} />


      </div>





      {/* Chat Area */}


      <div className="flex-1 overflow-y-auto p-8 space-y-5">



        {messages.length === 0 && (


          <div className="flex justify-center mt-20">


            <div className="bg-blue-900 border border-blue-800 rounded-2xl shadow-xl p-10 text-center">


              <h2 className="text-2xl font-bold text-white">

                👋 Welcome to LanguaAI

              </h2>



              <p className="text-blue-300 mt-4">

                Click the microphone or type a message below.

              </p>



            </div>


          </div>


        )}






        {messages.map((msg, index) => (


          <div
            key={index}
            className={`flex ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >



            <div

              className={`max-w-2xl rounded-2xl p-5 shadow-lg ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                  : "bg-blue-900 border border-blue-800 text-white"
              }`}

            >



              <p
                className={`font-semibold mb-2 ${
                  msg.sender === "user"
                    ? "text-white"
                    : "text-cyan-400"
                }`}
              >

                {msg.sender === "user"
                  ? "👤 You"
                  : "🤖 LanguaAI"}

              </p>




              <p
                className={
                  msg.sender === "user"
                    ? "text-white"
                    : "text-blue-100 whitespace-pre-wrap"
                }
              >

                {msg.text}

              </p>



            </div>



          </div>



        ))}







        {loading && (


          <div className="flex justify-start">


            <div className="bg-blue-900 border border-blue-800 rounded-2xl p-5 shadow-lg">


              <p className="font-semibold text-cyan-400">

                🤖 LanguaAI

              </p>



              <p className="mt-2 animate-pulse text-blue-300">

                Thinking...

              </p>



            </div>



          </div>


        )}



      </div>







      {/* Input Box */}



      <div className="bg-blue-950 border-t border-blue-800 p-5">



        <div className="flex gap-3">



          <input

            type="text"

            placeholder="Type your message..."

            value={input}

            onChange={(e) => setInput(e.target.value)}

            onKeyDown={(e) => {

              if (e.key === "Enter") {
                sendMessage();
              }

            }}

            className="flex-1 bg-blue-900 border border-blue-700 text-white placeholder-blue-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"

          />





          <button

            onClick={sendMessage}

            className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 rounded-xl font-semibold shadow-lg transition"

          >

            Send

          </button>




        </div>



      </div>




    </div>
  );
}

export default ChatWindow;
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");

  // Function to send message (used by both voice and text)
  const sendToAI = async (text) => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text,
      },
    ]);

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: data.reply,
        },
      ]);

      if (data.reply) {
        const speech = new SpeechSynthesisUtterance(data.reply);
        speech.lang = "en-US";
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
      }

    } catch (err) {

      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Could not connect to AI.",
        },
      ]);

    }

    setLoading(false);
  };


  // Text message
  const sendMessage = () => {
    sendToAI(input);
    setInput("");
  };


  // Voice message
  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;


    if (!SpeechRecognition) {
      alert("Please use Google Chrome.");
      return;
    }


    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;


    recognition.start();


    recognition.onresult = (event) => {

      const text = event.results[0][0].transcript;
      sendToAI(text);

    };


    recognition.onerror = () => {

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Speech recognition failed.",
        },
      ]);

    };

  };


  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-black">

      <Sidebar />

      <ChatWindow
        messages={messages}
        loading={loading}
        startListening={startListening}
        input={input}
        setInput={setInput}
        sendMessage={sendMessage}
      />

    </div>
  );
}

export default Chat;
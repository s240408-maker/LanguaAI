function VoiceButton({ startListening }) {

  return (
    <button
      onClick={startListening}
      className="
      bg-gradient-to-r from-blue-500 to-cyan-500 
      hover:from-blue-600 hover:to-cyan-600
      text-white
      px-8
      py-4
      rounded-full
      font-semibold
      text-lg
      shadow-lg
      shadow-blue-500/30
      transition
      duration-300
      hover:scale-105
      "
    >
      🎤 Speak
    </button>
  );
}

export default VoiceButton;
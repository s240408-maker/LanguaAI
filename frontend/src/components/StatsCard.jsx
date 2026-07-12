function StatsCard({ title, value, icon, color }) {
  return (
    <div className="bg-blue-950 rounded-2xl shadow-lg p-6 border border-blue-800 hover:border-cyan-400 transition duration-300 hover:shadow-cyan-500/20">

      <div className={`text-3xl ${color}`}>
        {icon}
      </div>

      <p className="text-blue-300 mt-4">
        {title}
      </p>

      <h2 className="text-4xl font-bold text-white mt-2">
        {value}
      </h2>

    </div>
  );
}

export default StatsCard;
import React from "react";

const DashboardHome = () => {
  return (
    <div>

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-8">
        Good Morning, <span className="text-blue-400">Tanu 👋</span>
      </h1>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-gradient-to-br from-blue-500/20 to-indigo-500/20 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <p className="text-gray-400">Total Tasks</p>
          <h2 className="text-3xl font-bold mt-2">24</h2>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <p className="text-gray-400">Completed</p>
          <h2 className="text-3xl font-bold mt-2 text-green-400">18</h2>
        </div>

        <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <p className="text-gray-400">Pending</p>
          <h2 className="text-3xl font-bold mt-2 text-yellow-400">4</h2>
        </div>

        <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <p className="text-gray-400">Overdue</p>
          <h2 className="text-3xl font-bold mt-2 text-red-400">2</h2>
        </div>

      </div>

      {/* Main Grid */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* AI Insights */}
        <div className="col-span-2 bg-slate-800/60 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold mb-3">
            🤖 AI Insights
          </h2>

          <p className="text-gray-400">
            You are most productive in the morning. Focus on high priority tasks early to maximize output.
          </p>

        </div>

        {/* Productivity Card */}
        <div className="bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-xl border border-slate-700 p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold mb-3">
            Productivity Score ⚡
          </h2>

          <h1 className="text-4xl font-bold text-blue-400">
            78%
          </h1>

          <p className="text-gray-400 mt-2">
            Keep going! You're doing great this week.
          </p>

        </div>

      </div>

    </div>
  );
};

export default DashboardHome;
import React from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, CheckSquare, MessageCircle, Users } from "lucide-react";

const Landing = () => {

  const navigate = useNavigate();

  return (

    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-5">

        <h1 className="text-2xl font-bold text-blue-400">
          TaskAI
        </h1>

        <div className="space-x-8 hidden md:flex text-gray-300 font-medium">
          <a href="#">Features</a>
          <a href="#">How it Works</a>
          <a href="#">Pricing</a>
        </div>

        <div className="space-x-4">

          <button
            onClick={() => navigate("/login")}
            className="text-gray-300 hover:text-white"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="bg-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Get Started
          </button>

        </div>

      </nav>

      {/* HERO SECTION */}
      <section className="text-center px-6 mt-20">

        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Think. Plan. <span className="text-blue-400">Execute.</span>
        </h1>

        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
          AI-powered task management system to organize work, collaborate with teams,
          and boost productivity smarter than ever.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">

          <button
            onClick={() => navigate("/signup")}
            className="bg-blue-500 px-8 py-3 rounded-lg text-lg hover:scale-105 transition"
          >
            Get Started
          </button>

          <button
            onClick={() => navigate("/login")}
            className="border border-gray-600 px-8 py-3 rounded-lg text-lg hover:bg-slate-700 transition"
          >
            Login
          </button>

        </div>

        {/* BIG HERO IMAGE */}
        <img
          src="https://cdn.dribbble.com/users/1615584/screenshots/14203553/media/edc6e4e1c9f6f0e5d5d5e9c0e54796a5.png"
          alt="AI Illustration"
          className="mx-auto mt-16 w-[400px] hover:scale-105 transition duration-300"
        />

      </section>

      {/* FEATURES */}
      <section className="mt-32 px-10">

        <h2 className="text-3xl font-bold text-center">
          Powerful Features
        </h2>

        <p className="text-center text-gray-400 mt-3">
          Everything you need to stay productive
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-12">

          <div className="bg-slate-800 p-8 rounded-xl hover:shadow-xl hover:scale-105 transition text-center">
            <CheckSquare size={40} className="text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Task Management</h3>
            <p className="text-gray-400 mt-2">Organize tasks efficiently with AI.</p>
          </div>

          <div className="bg-slate-800 p-8 rounded-xl hover:shadow-xl hover:scale-105 transition text-center">
            <Calendar size={40} className="text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Smart Scheduling</h3>
            <p className="text-gray-400 mt-2">Manage deadlines and meetings.</p>
          </div>

          <div className="bg-slate-800 p-8 rounded-xl hover:shadow-xl hover:scale-105 transition text-center">
            <MessageCircle size={40} className="text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Team Chat</h3>
            <p className="text-gray-400 mt-2">Collaborate in real-time.</p>
          </div>

          <div className="bg-slate-800 p-8 rounded-xl hover:shadow-xl hover:scale-105 transition text-center">
            <Users size={40} className="text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Collaboration</h3>
            <p className="text-gray-400 mt-2">Work together seamlessly.</p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="mt-32 bg-blue-500 py-20 text-center px-6">

        <h2 className="text-4xl font-bold">
          Start Managing Tasks Smarter
        </h2>

        <p className="mt-4 text-blue-100">
          Boost your productivity with AI today.
        </p>

        <button
          onClick={() => navigate("/signup")}
          className="mt-8 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
        >
          Get Started
        </button>

      </section>

    </div>
  );
};

export default Landing;
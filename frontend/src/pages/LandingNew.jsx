import React from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, CheckSquare, MessageCircle, Users, Zap, Target, Clock, Star, ArrowRight, Play, Sparkles, Brain, Shield } from "lucide-react";
import TasklyfeLogo from "../components/TasklyfeLogo";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-gray-900 min-h-screen font-sans">
      {/* UNIQUE LOGO */}
      <style jsx>{`
        .logo-text {
          background: linear-gradient(135deg, #0EA5E9 0%, #3B82F6 50%, #8B5CF6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .logo-icon {
          background: linear-gradient(135deg, #0EA5E9, #3B82F6, #8B5CF6);
          border-radius: 12px;
          padding: 8px;
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <TasklyfeLogo />
        </div>
        <div className="space-x-8 hidden md:flex text-gray-600 font-medium">
          <a href="#features" className="hover:text-sky-600 transition">Features</a>
          <a href="#testimonials" className="hover:text-sky-600 transition">Reviews</a>
          <a href="#pricing" className="hover:text-sky-600 transition">Pricing</a>
        </div>
        <div className="space-x-4">
          <button
            onClick={() => navigate("/login")}
            className="text-gray-600 hover:text-sky-600 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="bg-sky-500 text-white px-5 py-2 rounded-lg hover:bg-sky-600 transition shadow-md"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="text-center px-6 py-20 bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-sky-100 text-sky-700 text-sm font-medium">
              <Sparkles size={16} className="mr-2" />
              AI-Powered Task Management
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900 mb-6">
            Organize your work.<br />
            <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">Get things done.</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Tasklyfe is the AI-powered task management app that helps you stay organized,
            collaborate with your team, and boost productivity like never before.
          </p>
          <div className="flex justify-center gap-4 flex-wrap mb-12">
            <button
              onClick={() => navigate("/signup")}
              className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:from-sky-600 hover:to-blue-700 transition shadow-lg flex items-center gap-2"
            >
              Start for free
              <ArrowRight size={20} />
            </button>
            <button
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg text-lg hover:bg-gray-50 transition flex items-center gap-2"
            >
              <Play size={20} />
              Watch demo
            </button>
          </div>

          {/* HERO ILLUSTRATION */}
          <div className="relative">
            <div className="w-full max-w-5xl mx-auto">
              {/* Main Dashboard Illustration */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Task List */}
                  <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
                    <div className="flex items-center mb-4">
                      <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center mr-3">
                        <CheckSquare size={16} className="text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900">Today's Tasks</h3>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-green-400 rounded-full mr-3"></div>
                        <span className="text-sm text-gray-600">Review project proposal</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-yellow-400 rounded-full mr-3"></div>
                        <span className="text-sm text-gray-600">Team meeting at 3 PM</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-sky-400 rounded-full mr-3"></div>
                        <span className="text-sm text-gray-600">Update documentation</span>
                      </div>
                    </div>
                  </div>

                  {/* AI Assistant */}
                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
                    <div className="flex items-center mb-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                        <Brain size={16} className="text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900">AI Assistant</h3>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-3 shadow-sm">
                        <p className="text-xs text-gray-600 mb-2">Suggested priority:</p>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                          <span className="text-sm font-medium text-gray-900">High</span>
                        </div>
                      </div>
                      <div className="bg-white rounded-lg p-3 shadow-sm">
                        <p className="text-xs text-gray-600 mb-2">Best time to work:</p>
                        <span className="text-sm font-medium text-gray-900">9:00 AM - 11:00 AM</span>
                      </div>
                    </div>
                  </div>

                  {/* Team Collaboration */}
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
                    <div className="flex items-center mb-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center mr-3">
                        <Users size={16} className="text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900">Team Space</h3>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-sky-400 rounded-full flex items-center justify-center text-xs text-white font-bold mr-2">S</div>
                        <span className="text-sm text-gray-600">Sarah commented</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-purple-400 rounded-full flex items-center justify-center text-xs text-white font-bold mr-2">M</div>
                        <span className="text-sm text-gray-600">Mike assigned task</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-emerald-400 rounded-full flex items-center justify-center text-xs text-white font-bold mr-2">A</div>
                        <span className="text-sm text-gray-600">Anna completed task</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Target size={32} className="text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Clock size={24} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 px-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Everything you need to stay productive
          </h2>
          <p className="text-center text-gray-600 text-lg mb-16">
            Powerful features designed to streamline your workflow
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition border border-gray-100 text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <CheckSquare size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Smart Task Management</h3>
              <p className="text-gray-600">Create, organize, and prioritize tasks with AI assistance that learns your preferences.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition border border-gray-100 text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <Brain size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Intelligence</h3>
              <p className="text-gray-600">Advanced AI that suggests priorities, predicts deadlines, and optimizes your workflow.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition border border-gray-100 text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <Users size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Seamless Collaboration</h3>
              <p className="text-gray-600">Work together with your team in real-time with shared workspaces and comments.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition border border-gray-100 text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <Target size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Goal Tracking</h3>
              <p className="text-gray-600">Set and achieve your goals with progress tracking and milestone celebrations.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition border border-gray-100 text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <Clock size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Time Management</h3>
              <p className="text-gray-600">Track time spent on tasks and get insights to improve your efficiency.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition border border-gray-100 text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <Shield size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Enterprise Security</h3>
              <p className="text-gray-600">Bank-level security with end-to-end encryption and compliance features.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-20 px-10 bg-gradient-to-br from-gray-50 to-sky-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Loved by teams worldwide
          </h2>
          <p className="text-center text-gray-600 text-lg mb-16">
            See what our users have to say about Tasklyfe
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-amber-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Tasklyfe has transformed how our team manages projects. The AI features are incredible!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  SJ
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Sarah Johnson</p>
                  <p className="text-gray-600 text-sm">Product Manager</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-amber-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "The collaboration features make remote work so much easier. Highly recommended!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  MC
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Mike Chen</p>
                  <p className="text-gray-600 text-sm">Team Lead</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-amber-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Finally, a task manager that actually helps me get things done. The AI is a game changer."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  AR
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Anna Rodriguez</p>
                  <p className="text-gray-600 text-sm">Freelancer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 px-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            How it works
          </h2>
          <p className="text-center text-gray-600 text-lg mb-16">
            Get started in three simple steps
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-sky-400 to-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Sign up</h3>
              <p className="text-gray-600">Create your account and set up your workspace in minutes.</p>
            </div>
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Create tasks</h3>
              <p className="text-gray-600">Add tasks, set priorities, and let AI optimize your workflow.</p>
            </div>
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Collaborate & Complete</h3>
              <p className="text-gray-600">Work with your team and get things done efficiently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 text-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Ready to boost your productivity?
          </h2>
          <p className="text-xl text-sky-100 mb-8">
            Join thousands of users who trust Tasklyfe for their task management needs.
          </p>
          <button
            onClick={() => navigate("/signup")}
            className="bg-white text-sky-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg text-lg"
          >
            Get Started for Free
          </button>
        </div>
      </section>
    </div>
  );
};

export default Landing;
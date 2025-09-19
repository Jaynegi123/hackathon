
import React from "react";

const HomePage = () => {
  return (
    <div className="relative min-h-screen font-sans text-white overflow-x-hidden">

      {/* Animated Gradient Background */}
      <div className="fixed top-0 left-0 w-full h-full bg-gradient-to-tr from-purple-900 via-pink-950 to-black animate-gradient-x -z-20"></div>

      {/* Particle / Grid Background */}
      <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:40px_40px] animate-[moveBg_12s_linear_infinite] -z-10"></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-xl shadow-lg border-b border-white/10 z-50 transition-all duration-500">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center group">
            <img
              src="../src/assets/image/Future-Fit Logo.png"
              alt="Logo"
              className="h-12 w-auto drop-shadow-[0_0_15px_rgba(168,85,247,0.6)] transition-transform duration-500 group-hover:scale-110"
            />
          </a>
          <ul className="flex space-x-8 font-medium">
            {[
              { label: "Features", href: "#section1" },
              { label: "Future", href: "#section2" },
              { label: "Login", href: "/Signin" },
              { label: "Register", href: "/Register" },
            ].map((item, i) => (
              <li key={i}>
                <a
                  href={item.href}
                  className="relative text-white hover:text-purple-400 transition duration-300 
                             after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-purple-400 
                             after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Section 1 - Hero */}
      <section
        id="section1"
        className="pt-32 pb-20 text-center px-6 container mx-auto relative z-10"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text 
                       bg-gradient-to-r from-purple-400 via-purple-500 to-purple-300 mb-14 
                       opacity-0 animate-fadeInDown">
          Welcome to Smart AI Career Platform
        </h1>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Smart Competency Diagnostic Test",
            "Career Fit Score & Skill Gap Analysis",
            "Personalized Job & Learning Path Suggestions",
            "Auto Resume Generator",
            "AI-powered Market Insights Dashboard",
            "AI-powered Diagnostic Tool to Assess Skills",
            "Smart Scoring System with Career Insights",
            "Community & Mentorship Integration (Future Scope)",
          ].map((item, index) => (
            <div
              key={index}
              className={`bg-white/10 border border-white/20 rounded-3xl p-8 text-center backdrop-blur-xl 
                          transition-transform duration-700 hover:-translate-y-2 hover:scale-105 
                          hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] opacity-0 animate-fadeInUp`}
              style={{ animationDelay: `${0.2 * index}s`, animationFillMode: "forwards" }}
            >
              <h5 className="text-lg font-semibold text-purple-200 tracking-wide">{item}</h5>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2 */}
      <section
        id="section2"
        className="py-24 text-center bg-gradient-to-r from-purple-900/15 to-pink-900/15 relative"
      >
        <h2
          className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text 
                     bg-gradient-to-r from-purple-300 via-purple-400 to-purple-200 
                     opacity-0 animate-fadeInUp"
        >
          How Our AI Application Transforms Your Future
        </h2>
      </section>

      {/* Section 3 - Features */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: "AI-Based Skill Test", desc: "Smart assessments powered by AI to evaluate user’s strengths and weaknesses." },
            { title: "No Skill Gap Job Recommendations", desc: "Matches users with jobs that fit their skills perfectly." },
            { title: "Roadmap Generation", desc: "Personalized learning roadmap to guide users step by step in their career journey." },
            { title: "Course Recommendations", desc: "Curated courses suggested based on skill gaps and career goals." },
            { title: "Resume Generation", desc: "Auto-build professional resumes highlighting user’s skills, projects, and achievements." },
          ].map((item, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-purple-800/15 to-pink-800/15 border border-white/20 rounded-3xl p-8 text-center backdrop-blur-xl 
                          transition-transform duration-700 hover:-translate-y-2 hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] 
                          opacity-0 animate-fadeInUp`}
              style={{ animationDelay: `${0.2 * index}s`, animationFillMode: "forwards" }}
            >
              <h5 className="font-bold text-xl mb-3 text-purple-200">{item.title}</h5>
              <p className="text-gray-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black/80 text-center text-white mt-12 border-t border-white/10">
        <div className="container mx-auto space-y-2">
          <h5 className="text-purple-400 font-extrabold tracking-wide">AI Career Platform</h5>
          <p className="text-gray-300">Contact: support@aicareer.com | Phone: +91 9876543210</p>
          <p className="text-gray-400">Created by: Hussain Murtaza & Team</p>
          <p className="mt-4 text-gray-500 text-sm">© 2025 AI Career Platform - All Rights Reserved</p>
        </div>
      </footer>

      {/* Tailwind Animations Keyframes */}
      <style>{`
        @keyframes moveBg {
          from { background-position: 0 0; }
          to { background-position: 40px 40px; }
        }
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 15s ease infinite;
        }

        @keyframes fadeInUp {
          from {opacity: 0; transform: translateY(20px);}
          to {opacity: 1; transform: translateY(0);}
        }
        @keyframes fadeInDown {
          from {opacity: 0; transform: translateY(-20px);}
          to {opacity: 1; transform: translateY(0);}
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease forwards;
        }
        .animate-fadeInDown {
          animation: fadeInDown 0.8s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default HomePage;



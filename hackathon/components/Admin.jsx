
import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Dummy Data
const data = [
  { name: "Skill A", value: 30 },
  { name: "Skill B", value: 20 },
  { name: "Skill C", value: 15 },
  { name: "Skill D", value: 25 },
  { name: "Skill E", value: 35 },
];

const students = [
  { id: 1, name: "John Doe", age: 22, course: "Full Stack Dev", email: "john.doe@email.com" },
  { id: 2, name: "Jane Smith", age: 24, course: "AI/ML", email: "jane.smith@email.com" },
  { id: 3, name: "Mike Ross", age: 23, course: "Cybersecurity", email: "mike.ross@email.com" },
];

export default function Admin() {
  const [activeOption, setActiveOption] = useState("View All Students");

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-purple-900 via-black to-pink-900 bg-[length:200%_200%] animate-gradientFlow px-4">
      {/* Navbar */}
      <header className="py-6 text-center text-4xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 drop-shadow-lg animate-fadeInUp">
        🚀 Admin Dashboard
      </header>

      <div className="flex flex-1 gap-6">
        {/* Sidebar */}
        <aside className="w-72 bg-black/40 backdrop-blur-xl border border-purple-700/40 rounded-2xl p-6 shadow-[0_0_25px_rgba(168,85,247,0.4)] animate-fadeInUp space-y-5">
          <h2 className="text-xl font-semibold text-pink-400">Options</h2>
          <ul className="space-y-3">
            {[
              "View Single Student",
              "View All Students",
              "Update Student",
              "Delete Student",
              "Add New Student",
            ].map((item, idx) => (
              <li key={idx}>
                <button
                  onClick={() => setActiveOption(item)}
                  className={`w-full py-3 px-4 rounded-xl font-semibold shadow-[0_0_20px_rgba(236,72,153,0.4)] bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(236,72,153,0.7)]
                    ${activeOption === item ? "ring-2 ring-pink-400" : ""}`}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-6 animate-fadeInUp">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-black/40 p-6 rounded-2xl border border-purple-700/40 shadow-lg text-center">
              <h3 className="text-gray-400 text-sm">Total Students</h3>
              <p className="text-3xl font-bold text-pink-400">{students.length}</p>
            </div>
            <div className="bg-black/40 p-6 rounded-2xl border border-purple-700/40 shadow-lg text-center">
              <h3 className="text-gray-400 text-sm">Avg Skill Score</h3>
              <p className="text-3xl font-bold text-purple-400">25</p>
            </div>
            <div className="bg-black/40 p-6 rounded-2xl border border-purple-700/40 shadow-lg text-center">
              <h3 className="text-gray-400 text-sm">Active Courses</h3>
              <p className="text-3xl font-bold text-pink-400">3</p>
            </div>
          </div>

          {/* Conditional Views */}
          {activeOption === "View All Students" && (
            <div className="bg-black/40 backdrop-blur-xl p-6 rounded-2xl border border-purple-700/40 shadow-xl">
              <h2 className="text-xl font-semibold text-pink-400 mb-4">👩‍🎓 All Students</h2>
              <table className="w-full text-gray-200 border-collapse">
                <thead>
                  <tr className="text-pink-400 border-b border-purple-700/40">
                    <th className="py-2 text-left">Name</th>
                    <th className="py-2 text-left">Age</th>
                    <th className="py-2 text-left">Course</th>
                    <th className="py-2 text-left">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.id} className="border-b border-purple-700/30 hover:bg-purple-900/20">
                      <td className="py-2">{s.name}</td>
                      <td>{s.age}</td>
                      <td>{s.course}</td>
                      <td>{s.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Chart */}
          <div className="bg-black/40 backdrop-blur-xl p-6 rounded-2xl border border-purple-700/40 shadow-[0_0_25px_rgba(168,85,247,0.4)]">
            <h2 className="text-xl font-semibold text-pink-400 mb-4">
              📊 Skill Progress
            </h2>
            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="name" stroke="#fff" />
                  <YAxis stroke="#fff" />
                  <Tooltip
                    contentStyle={{
                      background: "#111827",
                      color: "#fff",
                      borderRadius: "8px",
                      border: "1px solid #8b5cf6",
                    }}
                    cursor={{ fill: "transparent" }}
                  />
                  <Bar dataKey="value" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.9} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.9} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-400 text-sm">
        © 2025 <span className="text-pink-400 font-semibold">Future-Fit</span> | All Rights Reserved
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {opacity: 0; transform: translateY(30px) scale(0.95);} 
          to {opacity: 1; transform: translateY(0) scale(1);}
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease both; }
        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradientFlow { animation: gradientFlow 10s ease infinite; }
      `}</style>
    </div>
  );
}

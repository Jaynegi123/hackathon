
import { useState, useEffect } from "react";

export default function Mcq() {
  const [questions, setQuestions] = useState([]);
  const [selected, setSelected] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch questions from API (POST + Token)
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const token = localStorage.getItem("token"); // <-- must be set at login
        if (!token) throw new Error("No token found. Please login first.");

        const res = await fetch(
          "https://server-u7fe.onrender.com/api/users/skill-test",
          {
            method: "POST", // ✅ must be POST
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`, // ✅ token required
            },
            body: JSON.stringify({}), // send empty object if API doesn’t need input
          }
        );

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load questions");

        setQuestions(data.questions || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setFetching(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleOptionChange = (qId, option) => {
    setSelected((prev) => ({ ...prev, [qId]: option }));
  };

  // ✅ Submit answers to API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token found. Please login first.");

      const res = await fetch(
        "https://server-u7fe.onrender.com/api/users/submit-test",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ✅ pass token
          },
          body: JSON.stringify({ answers: selected }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Submission failed");

      setScore(data.score || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-lg">
        Loading questions...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-900 via-black to-pink-900 bg-[length:200%_200%] animate-gradientFlow px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-black/50 backdrop-blur-xl border border-purple-700/40 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.4)] p-8 space-y-8 relative animate-fadeInUp"
      >
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent tracking-wide drop-shadow-lg">
          Skill Test
        </h2>

        {/* Error */}
        {error && <p className="text-center text-red-400">{error}</p>}

        {/* Questions */}
        <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2">
          {questions.map((q, index) => (
            <div
              key={q._id || q.id}
              className="p-4 rounded-lg bg-gray-900/60 border border-purple-700/30"
            >
              <p className="text-white font-medium mb-3">
                {index + 1}. {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, idx) => (
                  <label
                    key={idx}
                    className={`flex items-center space-x-2 cursor-pointer p-2 rounded-lg transition-all ${
                      selected[q._id || q.id] === opt
                        ? "bg-purple-700/40 text-pink-400"
                        : "hover:bg-gray-800/60 text-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${q._id || q.id}`}
                      value={opt}
                      checked={selected[q._id || q.id] === opt}
                      onChange={() => handleOptionChange(q._id || q.id, opt)}
                      className="hidden"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-xl font-semibold tracking-wide transition-all duration-300 relative overflow-hidden
            ${
              loading
                ? "opacity-70 cursor-wait bg-pink-700"
                : "bg-gradient-to-r from-purple-600 to-pink-600 shadow-[0_0_20px_rgba(236,72,153,0.5)] hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.7)] animate-pulseSlow"
            }`}
        >
          <span className="relative z-10">
            {loading ? "Submitting..." : "Submit Test"}
          </span>
        </button>

        {/* Score Display */}
        {score !== null && (
          <p className="text-center text-lg font-bold text-purple-300">
            ✅ You scored {score} / {questions.length}
          </p>
        )}

        {/* Glow effect */}
        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-20 blur-lg -z-10"></div>
      </form>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {opacity: 0; transform: translateY(30px) scale(0.95);} 
          to {opacity: 1; transform: translateY(0) scale(1);}
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease both;
        }

        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradientFlow {
          animation: gradientFlow 10s ease infinite;
        }

        @keyframes pulseSlow {
          0%, 100% { box-shadow: 0 0 20px rgba(236,72,153,0.4); }
          50% { box-shadow: 0 0 30px rgba(236,72,153,0.7); }
        }
        .animate-pulseSlow {
          animation: pulseSlow 2.5s infinite;
        }
      `}</style>
    </div>
  );
}

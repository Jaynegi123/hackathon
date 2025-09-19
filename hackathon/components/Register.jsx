
import React, { useState } from "react";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    category: "",
    skills: [],
  });

  const [isOpen, setIsOpen] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter((skill) => skill !== value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setIsClicked(true);

    try {
      const res = await fetch(
        "https://server-u7fe.onrender.com/api/users/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const text = await res.text(); // get raw text
      let result;
      try {
        result = JSON.parse(text); // try to parse JSON
      } catch {
        result = { message: text };
      }

      if (res.ok) {
        setMessage("✅ Registration Successful!");
        console.log("Success:", result);
      } else {
        setMessage(`❌ Error: ${result.message || "Something went wrong"}`);
      }
    } catch (err) {
      console.error("Network error:", err);
      setMessage("❌ Network error. Please try again.");
    } finally {
      setLoading(false);
      setIsClicked(false);
    }
  };

  // Skill categories
  const skillCategories = {
    "Full Stack": ["HTML", "CSS", "JavaScript", "React", "UI/UX", "API"],
    Frontend: ["HTML", "CSS", "React", "Tailwind", "Bootstrap"],
    Backend: ["Node.js", "Express", "MongoDB", "SQL", "Python"],
    "Data Analytics": ["Excel", "PowerBI", "Python", "R", "Tableau"],
    "AI Engineer": ["Machine Learning", "Deep Learning", "NLP", "TensorFlow"],
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-purple-950 to-black text-white px-4">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`px-6 py-3 rounded-xl font-bold mb-6 transition-all duration-300 
          ${
            isOpen
              ? "bg-pink-600 shadow-lg scale-95"
              : "bg-purple-600 shadow-xl hover:scale-105"
          }
        `}
      >
        {isOpen ? "Close Registration Form ✖" : "Open Registration Form ➕"}
      </button>

      {/* Collapsible Form */}
      <div
        className={`transition-all duration-700 overflow-hidden w-full max-w-2xl
          ${isOpen ? "max-h-[5000px] opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <form
          onSubmit={handleSubmit}
          className="bg-black/40 backdrop-blur-md border border-purple-800 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 relative"
        >
          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-extrabold text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            FUTURE-FIT Registration
          </h2>

          {/* Username */}
          <div className="flex flex-col">
            <label className="text-sm mb-1">Username</label>
            <input
              type="text"
              name="username"
              onChange={handleChange}
              className="px-3 py-2 rounded-md bg-gray-900 border border-purple-700 focus:ring-2 focus:ring-purple-500 outline-none text-sm"
              required
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              className="px-3 py-2 rounded-md bg-gray-900 border border-purple-700 focus:ring-2 focus:ring-purple-500 outline-none text-sm"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="text-sm mb-1">Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              className="px-3 py-2 rounded-md bg-gray-900 border border-purple-700 focus:ring-2 focus:ring-purple-500 outline-none text-sm"
              required
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="text-sm mb-1">Category</label>
            <select
              name="category"
              onChange={handleChange}
              className="px-3 py-2 rounded-md bg-gray-900 border border-purple-700 focus:ring-2 focus:ring-purple-500 outline-none text-sm"
              required
            >
              <option value="">Select Category</option>
              {Object.keys(skillCategories).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Skills Accordion */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Select Skills</h3>
            {Object.entries(skillCategories).map(([category, skills]) => (
              <div
                key={category}
                className="mb-4 border border-purple-700 rounded-lg"
              >
                {/* Category Header */}
                <button
                  type="button"
                  onClick={() =>
                    setOpenCategory(openCategory === category ? null : category)
                  }
                  className="w-full flex justify-between items-center px-4 py-2 bg-purple-900/40 hover:bg-purple-800/50 rounded-lg font-bold"
                >
                  <span>{category}</span>
                  <span>{openCategory === category ? "▲" : "▼"}</span>
                </button>

                {/* Skills */}
                <div
                  className={`transition-all duration-500 overflow-hidden px-4 
                    ${openCategory === category ? "max-h-96 py-3" : "max-h-0"}
                  `}
                >
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {skills.map((skill) => (
                      <label
                        key={skill}
                        className="flex items-center space-x-2 text-sm"
                      >
                        <input
                          type="checkbox"
                          value={skill}
                          onChange={handleChange}
                          className="accent-purple-600"
                        />
                        <span>{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
                  <input
          type="file"
          accept="image/*"
          className="w-full text-sm text-gray-300 file:mr-3 file:py-2 file:px-4 file:rounded-lg 
                     file:border-0 file:text-sm file:font-semibold 
                     file:bg-purple-600 file:text-white hover:file:bg-purple-700"
        />


          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            onMouseDown={() => setIsClicked(true)}
            onMouseUp={() => setIsClicked(false)}
            className={`w-full py-3 rounded-lg font-semibold transition-all duration-300
              ${
                isClicked
                  ? "bg-pink-700 scale-95 shadow-inner"
                  : "bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg hover:scale-105"
              }`}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>

          {/* API Message */}
          {message && (
            <p className="text-center mt-4 text-sm font-semibold">{message}</p>
          )}
        </form>
      </div>
    </div>
  );
}

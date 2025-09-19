import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isClicked, setIsClicked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Example: replace with your backend login API
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Login failed");

      const data = await response.json();
      console.log("Login response:", data);

      // ✅ navigate to dashboard or home page
      navigate("/Home");

    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-900 via-black to-pink-900 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-black/50 backdrop-blur-xl border border-purple-700/40 rounded-2xl shadow-lg p-8 space-y-6 relative"
      >
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent tracking-wide">
          Login
        </h2>

        {/* Email */}
        <div className="relative">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="peer w-full px-3 pt-5 pb-2 rounded-lg bg-gray-900/70 border border-purple-700/40 focus:border-pink-500 focus:ring-2 focus:ring-purple-500 text-white text-sm outline-none transition-all"
          />
          <label className="absolute left-3 top-2.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-xs peer-focus:top-2.5 peer-focus:text-purple-400 peer-focus:text-sm">
            Email
          </label>
        </div>

        {/* Password */}
        <div className="relative">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="peer w-full px-3 pt-5 pb-2 rounded-lg bg-gray-900/70 border border-purple-700/40 focus:border-pink-500 focus:ring-2 focus:ring-purple-500 text-white text-sm outline-none transition-all"
          />
          <label className="absolute left-3 top-2.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-xs peer-focus:top-2.5 peer-focus:text-purple-400 peer-focus:text-sm">
            Password
          </label>
        </div>

        {/* Error Message */}
        {error && <p className="text-sm text-center text-red-400">{error}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          onMouseDown={() => setIsClicked(true)}
          onMouseUp={() => setIsClicked(false)}
          className={`w-full py-3 rounded-xl font-semibold tracking-wide transition-all duration-300 relative overflow-hidden
            ${isClicked
              ? "bg-pink-700 scale-95 shadow-inner"
              : "bg-gradient-to-r from-purple-600 to-pink-600 shadow-md hover:scale-105 hover:shadow-lg"} 
            ${loading ? "opacity-70 cursor-wait" : ""}`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Footer with link */}
        <p className="text-sm text-center text-gray-400">
          Don’t have an account?{" "}
          <Link
            to="/Verification"
            className="text-purple-400 hover:text-pink-500 font-medium transition-colors"
          >
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}

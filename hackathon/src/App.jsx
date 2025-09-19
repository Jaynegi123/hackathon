import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "../components/Home";
import Signin from "../components/Signin";
import Verification from "../components/Verification";
import Otp from "../components/Otp";
import Mcq from "../components/Mcq";
import SkillTest from "../components/SkillTest";
import Admin from"../components/Admin"
import Register from "../components/Register"



export default function App() {
  return (
    <Router>
      <nav className="flex justify-between items-center px-8 py-4 bg-gradient-to-r from-gray-900 via-purple-900 to-black shadow-lg">
     
            <img
              src="../src/assets/image/Future-Fit Logo.png"
              alt="Logo"
              className="h-12 w-auto drop-shadow-[0_0_15px_rgba(168,85,247,0.6)] transition-transform duration-500 group-hover:scale-110"
            />

        <div className="flex space-x-6 text-gray-300 font-medium">
          <Link
            to="/"
            className="hover:text-pink-400 transition-colors duration-300"
          >
            Home
          </Link>
          <Link
            to="/register"
            className="hover:text-purple-400 transition-colors duration-300"
          >
            Register
          </Link>
          <Link
            to="/signin"
            className="hover:text-purple-400 transition-colors duration-300"
          >
            Sign In
          </Link>


        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/mcq" element={<Mcq />} />
        <Route path="/SkillTest" element={<SkillTest />} />
         <Route path="/admin" element={<Admin/>} />
          <Route path="/register" element={<Register/>} />
      </Routes>
    </Router>
  );
}

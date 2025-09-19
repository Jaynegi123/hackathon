import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function Verification() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [isClicked, setIsClicked] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validateEmail(email)) {
      setStatus("error");
      setMessage("⚠ Please enter a valid email address.");
      return;
    }

    try {
      setStatus("sending");
      setMessage("⏳ Sending verification link...");

      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus("success");
      setMessage("✅ Verification email sent! Redirecting...");

      setTimeout(() => {
        navigate("/Otp");
      }, 1500);
    } catch (err) {
      setStatus("error",err);
      setMessage("❌ Something went wrong. Please try again.");
    }
  };

  const isDisabled = status === "sending";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-900 via-black to-pink-900 bg-[length:200%_200%] animate-gradientFlow px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-black/50 backdrop-blur-xl border border-purple-700/40 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.4)] p-8 space-y-8 relative animate-fadeInUp"
      >
        {/* Progress Step */}
        <p className="text-center text-sm text-gray-400">Step 1 of 2 → Verify Email</p>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent tracking-wide drop-shadow-lg">
          Verify Your Email
        </h2>

        <p className="text-sm text-gray-400 text-center">
          Enter your email and we'll send you a one-time code.
        </p>

        {/* Email Input */}
        <div className="relative group">
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") {
                setStatus("idle");
                setMessage("");
              }
            }}
            required
            placeholder=" "
            className="peer w-full px-3 pt-5 pb-2 rounded-lg bg-gray-900/70 border border-purple-700/40 
              focus:border-pink-500 focus:ring-2 focus:ring-purple-500 text-white text-sm outline-none 
              transition-all hover:shadow-lg hover:scale-105"
          />
          <label className="absolute left-3 top-2.5 text-gray-400 text-sm transition-all 
            peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-500 
            peer-focus:top-2.5 peer-focus:text-pink-400 peer-focus:text-sm">
            Email Address
          </label>
        </div>

        {/* Message */}
        {message && (
          <div
            role={status === "error" ? "alert" : "status"}
            className={`text-sm text-center ${
              status === "error"
                ? "text-red-400"
                : status === "success"
                ? "text-green-400"
                : "text-gray-400"
            }`}
          >
            {message}
          </div>
        )}

        {/* Verify Button */}
        <button
          type="submit"
          disabled={isDisabled}
          onMouseDown={() => setIsClicked(true)}
          onMouseUp={() => setIsClicked(false)}
          className={`w-full py-3 rounded-xl font-semibold tracking-wide transition-all duration-300 relative overflow-hidden
            ${
              isDisabled
                ? "opacity-70 cursor-wait bg-gray-700"
                : isClicked
                ? "bg-pink-700 scale-95 shadow-inner"
                : "bg-gradient-to-r from-purple-600 to-pink-600 shadow-[0_0_20px_rgba(236,72,153,0.5)] hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.7)]"
            }`}
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {status === "sending" ? (
              <>
                <span className="loader w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></span>
                Sending...
              </>
            ) : status === "success" ? (
              "✔ Sent"
            ) : (
              "Verify Email"
            )}
          </span>
          <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity"></span>
        </button>

        {/* Glow Effect */}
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

        .loader {
          border-top-color: transparent;
        }
      `}</style>
    </div>
  );
}




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const validateEmail = (email) =>
//   /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// export default function Verification() {
//   const [email, setEmail] = useState("");
//   const [status, setStatus] = useState("idle");
//   const [message, setMessage] = useState("");
//   const [isClicked, setIsClicked] = useState(false);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     if (!validateEmail(email)) {
//       setStatus("error");
//       setMessage("⚠ Please enter a valid email address.");
//       return;
//     }

//     try {
//       setStatus("sending");
//       setMessage("⏳ Sending verification link...");

//       const response = await fetch(
//         "https://server-u7fe.onrender.com/api/users/send-otp",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ email }),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         setStatus("success");
//         setMessage("✅ Verification email sent! Redirecting...");
//         setTimeout(() => {
//           navigate("/Otp", { state: { email } }); // pass email to OTP page
//         }, 1500);
//       } else {
//         setStatus("error");
//         setMessage(data.message || "❌ Something went wrong. Please try again.");
//       }
//     } catch (err) {
//       setStatus("error");
//       setMessage("❌ Unable to reach the server. Please try again later.");
//       console.error(err);
//     }
//   };

//   const isDisabled = status === "sending";

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-900 via-black to-pink-900 bg-[length:200%_200%] animate-gradientFlow px-4">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-md bg-black/50 backdrop-blur-xl border border-purple-700/40 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.4)] p-8 space-y-8 relative animate-fadeInUp"
//       >
//         <p className="text-center text-sm text-gray-400">Step 1 of 2 → Verify Email</p>
//         <h2 className="text-3xl md:text-4xl font-extrabold text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent tracking-wide drop-shadow-lg">
//           Verify Your Email
//         </h2>
//         <p className="text-sm text-gray-400 text-center">
//           Enter your email and we'll send you a one-time code.
//         </p>

//         <div className="relative group">
//           <input
//             type="email"
//             name="email"
//             value={email}
//             onChange={(e) => {
//               setEmail(e.target.value);
//               if (status !== "idle") {
//                 setStatus("idle");
//                 setMessage("");
//               }
//             }}
//             required
//             placeholder=" "
//             className="peer w-full px-3 pt-5 pb-2 rounded-lg bg-gray-900/70 border border-purple-700/40 
//               focus:border-pink-500 focus:ring-2 focus:ring-purple-500 text-white text-sm outline-none 
//               transition-all hover:shadow-lg hover:scale-105"
//           />
//           <label className="absolute left-3 top-2.5 text-gray-400 text-sm transition-all 
//             peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-500 
//             peer-focus:top-2.5 peer-focus:text-pink-400 peer-focus:text-sm">
//             Email Address
//           </label>
//         </div>

//         {message && (
//           <div
//             role={status === "error" ? "alert" : "status"}
//             className={`text-sm text-center ${
//               status === "error"
//                 ? "text-red-400"
//                 : status === "success"
//                 ? "text-green-400"
//                 : "text-gray-400"
//             }`}
//           >
//             {message}
//           </div>
//         )}

//         <button
//           type="submit"
//           disabled={isDisabled}
//           onMouseDown={() => setIsClicked(true)}
//           onMouseUp={() => setIsClicked(false)}
//           className={`w-full py-3 rounded-xl font-semibold tracking-wide transition-all duration-300 relative overflow-hidden
//             ${
//               isDisabled
//                 ? "opacity-70 cursor-wait bg-gray-700"
//                 : isClicked
//                 ? "bg-pink-700 scale-95 shadow-inner"
//                 : "bg-gradient-to-r from-purple-600 to-pink-600 shadow-[0_0_20px_rgba(236,72,153,0.5)] hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.7)]"
//             }`}
//         >
//           <span className="relative z-10 flex items-center justify-center gap-2">
//             {status === "sending" ? (
//               <>
//                 <span className="loader w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></span>
//                 Sending...
//               </>
//             ) : status === "success" ? (
//               "✔ Sent"
//             ) : (
//               "Verify Email"
//             )}
//           </span>
//           <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity"></span>
//         </button>

//         <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-20 blur-lg -z-10"></div>
//       </form>

//       <style>{`
//         @keyframes fadeInUp {
//           from {opacity: 0; transform: translateY(30px) scale(0.95);} 
//           to {opacity: 1; transform: translateY(0) scale(1);}
//         }
//         .animate-fadeInUp {
//           animation: fadeInUp 0.8s ease both;
//         }

//         @keyframes gradientFlow {
//           0% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//           100% { background-position: 0% 50%; }
//         }
//         .animate-gradientFlow {
//           animation: gradientFlow 10s ease infinite;
//         }

//         .loader {
//           border-top-color: transparent;
//         }
//       `}</style>
//     </div>
//   );
// }

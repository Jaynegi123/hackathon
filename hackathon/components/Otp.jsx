

// import React, { useState, useRef } from "react";

// export default function OtpVerificationForm() {
//   const [otp, setOtp] = useState(new Array(6).fill(""));
//   const [status, setStatus] = useState("idle"); // idle | verifying | success | error
//   const [isClicked, setIsClicked] = useState(false);
//   const inputRefs = useRef([]);

//   // Handle input change
//   const handleChange = (value, index) => {
//     if (/^[0-9]?$/.test(value)) {
//       const newOtp = [...otp];
//       newOtp[index] = value;
//       setOtp(newOtp);

//       if (value && index < 5) {
//         inputRefs.current[index + 1].focus();
//       }
//     }
//   };

//   // Handle backspace
//   const handleKeyDown = (e, index) => {
//     if (e.key === "Backspace" && !otp[index] && index > 0) {
//       inputRefs.current[index - 1].focus();
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const otpValue = otp.join("");

//     if (otpValue.length < 6) {
//       setStatus("error");
//       return;
//     }

//     setStatus("verifying");
//     setTimeout(() => {
//       if (otpValue === "123456") {
//         setStatus("success");
//       } else {
//         setStatus("error");
//       }
//     }, 1200);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-900 via-black to-pink-900 bg-[length:200%_200%] animate-gradientFlow px-4">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-md bg-black/50 backdrop-blur-xl border border-purple-700/40 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.4)] p-8 space-y-8 relative animate-fadeInUp"
//       >
//         {/* Title */}
//         <h2 className="text-3xl md:text-4xl font-extrabold text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent tracking-wide drop-shadow-lg">
//           OTP Verification
//         </h2>

//         <p className="text-sm text-gray-300 text-center">
//           Enter the 6-digit code sent to your email.
//         </p>

//         {/* OTP Inputs */}
//         <div className="flex justify-between gap-2">
//           {otp.map((digit, index) => (
//             <input
//               key={index}
//               type="text"
//               maxLength="1"
//               value={digit}
//               onChange={(e) => handleChange(e.target.value, index)}
//               onKeyDown={(e) => handleKeyDown(e, index)}
//               ref={(el) => (inputRefs.current[index] = el)}
//               className="w-12 h-12 text-center text-lg font-bold rounded-lg bg-gray-900/70 border border-purple-700/40 focus:border-pink-500 focus:ring-2 focus:ring-purple-500 text-white outline-none transition-all hover:shadow-lg hover:scale-105"
//             />
//           ))}
//         </div>

//         {/* Status Messages */}
//         {status === "error" && (
//           <p className="text-sm text-center text-red-400">
//             Invalid OTP. Please try again.
//           </p>
//         )}
//         {status === "success" && (
//           <p className="text-sm text-center text-green-400">
//             OTP Verified Successfully 🎉
//           </p>
//         )}
//         {status === "verifying" && (
//           <p className="text-sm text-center text-gray-300">Verifying...</p>
//         )}

//         {/* Verify Button */}
//         <button
//           type="submit"
//           onMouseDown={() => setIsClicked(true)}
//           onMouseUp={() => setIsClicked(false)}
//           disabled={status === "verifying"}
//           className={`w-full py-3 rounded-xl font-semibold tracking-wide transition-all duration-300 relative overflow-hidden
//             ${
//               isClicked
//                 ? "bg-pink-700 scale-95 shadow-inner"
//                 : "bg-gradient-to-r from-purple-600 to-pink-600 shadow-[0_0_20px_rgba(236,72,153,0.5)] hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.7)] animate-pulseSlow"
//             }`}
//         >
//           <span className="relative z-10">
//             {status === "verifying"
//               ? "Verifying..."
//               : status === "success"
//               ? "Verified ✓"
//               : "Verify OTP"}
//           </span>
//           <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity"></span>
//         </button>

//         {/* Glow effect */}
//         <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-20 blur-lg -z-10"></div>
//       </form>

//       {/* Animations */}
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

//         @keyframes pulseSlow {
//           0%, 100% { box-shadow: 0 0 20px rgba(236,72,153,0.4); }
//           50% { box-shadow: 0 0 30px rgba(236,72,153,0.7); }
//         }
//         .animate-pulseSlow {
//           animation: pulseSlow 2.5s infinite;
//         }
//       `}</style>
//     </div>
//   );
// }
import React, { useState, useRef } from "react";

export default function OtpVerificationForm() {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [status, setStatus] = useState("idle"); // idle | verifying | success | error
  const [message, setMessage] = useState("");
  const [isClicked, setIsClicked] = useState(false);
  const inputRefs = useRef([]);

  // Handle input change
  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  // Handle backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join("");

    if (otpValue.length < 6) {
      setStatus("error");
      setMessage("Please enter a 6-digit OTP.");
      return;
    }

    setStatus("verifying");
    setMessage("Verifying...");

    try {
      const res = await fetch(
"https://server-u7fe.onrender.com/api/users/send-otp",
        {
          method: "Get",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ otp: otpValue }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage(data.message || "OTP Verified Successfully 🎉");
      } else {
        setStatus("error");
        setMessage(data.message || "Invalid OTP. Please try again.");
      }
    } catch (err) {
      setStatus("error",err);
      setMessage("Server error. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-900 via-black to-pink-900 bg-[length:200%_200%] animate-gradientFlow px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-black/50 backdrop-blur-xl border border-purple-700/40 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.4)] p-8 space-y-8 relative animate-fadeInUp"
      >
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent tracking-wide drop-shadow-lg">
          OTP Verification
        </h2>

        <p className="text-sm text-gray-300 text-center">
          Enter the 6-digit code sent to your email.
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-between gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              ref={(el) => (inputRefs.current[index] = el)}
              className="w-12 h-12 text-center text-lg font-bold rounded-lg bg-gray-900/70 border border-purple-700/40 focus:border-pink-500 focus:ring-2 focus:ring-purple-500 text-white outline-none transition-all hover:shadow-lg hover:scale-105"
            />
          ))}
        </div>

        {/* Status Messages */}
        {status !== "idle" && (
          <p
            className={`text-sm text-center ${
              status === "error"
                ? "text-red-400"
                : status === "success"
                ? "text-green-400"
                : "text-gray-300"
            }`}
          >
            {message}
          </p>
        )}

        {/* Verify Button */}
        <button
          type="submit"
          onMouseDown={() => setIsClicked(true)}
          onMouseUp={() => setIsClicked(false)}
          disabled={status === "verifying"}
          className={`w-full py-3 rounded-xl font-semibold tracking-wide transition-all duration-300 relative overflow-hidden
            ${
              isClicked
                ? "bg-pink-700 scale-95 shadow-inner"
                : "bg-gradient-to-r from-purple-600 to-pink-600 shadow-[0_0_20px_rgba(236,72,153,0.5)] hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.7)] animate-pulseSlow"
            }`}
        >
          <span className="relative z-10">
            {status === "verifying"
              ? "Verifying..."
              : status === "success"
              ? "Verified ✓"
              : "Verify OTP"}
          </span>
          <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity"></span>
        </button>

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

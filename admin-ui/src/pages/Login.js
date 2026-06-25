import { useState } from "react";
import { saveToken } from "../utils/auth";
import leftImg from '../assets/login-img.jpg';
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  
  const loginUser = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.token) {
  console.log("LOGIN SUCCESS");
  console.log(data);

  saveToken(data.token);

  console.log(
    "TOKEN IN STORAGE:",
    localStorage.getItem("token")
  );

  navigate("/dashboard");
} else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      alert("Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen bg-white flex items-center justify-center p-4">

    <div className="w-full  overflow-hidden border  bg-white/5 backdrop-blur-xl">

      <div className="grid md:grid-cols-2 h-full">

        {/* LEFT SIDE */}
        <div className="relative hidden md:block">

          <img
            src={leftImg}
            alt="Islamic Learning"
            className="w-full h-full object-cover"
          />

          {/* <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" /> */}

          {/* <div className="absolute bottom-10 left-10 text-white max-w-md">
            <h1 className="text-4xl font-bold leading-tight">
              RF Learning Platform
            </h1>

            <p className="mt-4 text-gray-200">
              Manage courses, teachers, students and Islamic learning content
              from one powerful dashboard.
            </p>
          </div> */}

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-8 bg-white/5 backdrop-blur-3xl">

          <div className="w-full max-w-md">

            <div className="text-center mb-8">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-green-800 flex items-center justify-center text-white text-2xl font-bold shadow-xl">
                RF
              </div>

              <p className="text-gray-700 mt-5">
                Login to continue to the admin dashboard
              </p>

            </div>

            <div className="space-y-5">

              <div>
                <label className="block text-sm text-gray-500 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-gray border border-black text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="••••••••"
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-gray border border-black text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <button
                onClick={loginUser}
                disabled={loading}
                className="w-full py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition-all"
              >
                {loading ? "Signing in..." : "Login"}
              </button>

            </div>

            <p className="text-center text-xs text-gray-500 mt-8">
              © 2026 RF Learning Admin System
            </p>

          </div>

        </div>

      </div>

    </div>

  </div>
);
}
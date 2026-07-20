import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Auth({ isLogedIn,setisLogedIn }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (isLogedIn) {
      navigate("/profile");
    }
  }, [isLogedIn, navigate]);


  function handleForm(e) {
    e.preventDefault();

    const form = e.target;

    let data = {
      email: form.email.value,
      pass: form.password.value,
    };

    if (data.email == "Admin@123" && data.pass == "1234") {
      setisLogedIn(true);
      navigate("/profile");
    } else {
      alert("Invalid Email or Password");
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-5">
      <div
        className="
      relative
      w-full
      max-w-md
      rounded-3xl
      border border-white/10
      bg-white/5
      backdrop-blur-xl
      shadow-[0_0_60px_rgba(0,255,255,0.08)]
      p-10
      overflow-hidden
    "
      >
        {/* Top Glow */}
        <div className="absolute -top-28 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

        {/* Heading */}
        <div className="relative text-center mb-10">
          <h1 className="text-4xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="mt-3 text-gray-400 text-sm">
            Login to continue your journey.
          </p>
        </div>

        <form onSubmit={handleForm} className="space-y-6 relative">

          {/* Email */}
          <div>
            <label className="text-gray-400 text-sm">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="
              mt-2
              w-full
              rounded-xl
              border border-white/10
              bg-white/5
              px-4
              py-3
              text-white
              placeholder:text-gray-500
              outline-none
              transition
              focus:border-cyan-400
              focus:ring-4
              focus:ring-cyan-400/20
            "
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-400 text-sm">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"

             className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20" required />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="
            group
            relative
            w-full
            overflow-hidden
            rounded-xl
            bg-cyan-500
            py-3
            font-semibold
            text-black
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:bg-cyan-400
            active:scale-95
          "
          >
            <span className="relative z-10">
              Sign In
            </span>

            <div
              className="
              absolute
              inset-0
              -translate-x-full
              bg-gradient-to-r
              from-transparent
              via-white/30
              to-transparent
              transition-all
              duration-700
              group-hover:translate-x-full
            "
            />
          </button>

        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-500">
          Shopify 🛍️
        </p>
      </div>
    </div>
  );
}
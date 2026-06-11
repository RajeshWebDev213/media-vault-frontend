import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (formData) => {
    setErrorMsg("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });
      console.log(data);
      localStorage.setItem("token", data.token);

      const token = localStorage.getItem("token");
      console.log("TOKEN:", token);
      navigate("/");
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute w-72 h-72 bg-violet-600/30 blur-[120px] rounded-full top-20 left-20" />
      <div className="absolute w-72 h-72 bg-blue-600/30 blur-[120px] rounded-full bottom-20 right-20" />

      <div className="relative w-full max-w-md">
        
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Media<span className="text-violet-500">Vault</span>
          </h1>

          <p className="text-zinc-400 mt-2">
            Sign in to continue
          </p>
        </div>

        {/* Card */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

          <form
            className="space-y-5"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Email */}
            <div>
              <label className="text-sm text-zinc-300 block mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-white outline-none focus:border-violet-500 transition"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Invalid email format",
                    },
                  })}
                />
              </div>

              {errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="text-sm text-zinc-300 block mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl py-3 pl-11 pr-12 text-white outline-none focus:border-violet-500 transition"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message:
                        "Password must be at least 6 characters",
                    },
                  })}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* API Error */}
            {errorMsg && (
              <p className="text-red-400 text-center text-sm">
                {errorMsg}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px bg-zinc-800 flex-1" />
            <span className="text-zinc-500 text-sm">
              OR
            </span>
            <div className="h-px bg-zinc-800 flex-1" />
          </div>

          {/* Register */}
          <p className="text-center text-zinc-400 text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-violet-400 hover:text-violet-300"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
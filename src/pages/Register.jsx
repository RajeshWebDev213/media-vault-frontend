import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function Register() {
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
      const { data } = await api.post("/api/auth/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("token", data.token);

      navigate("/login");
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
            Media<span className="text-[#7A263A]">Vault</span>
          </h1>

          <p className="text-sm text-[#6B6862] mt-1.5">
            Create your account
          </p>
        </div>

        {/* Panel */}
        <div className="bg-white border border-[#D9D5CC] rounded-[4px] p-8">

          <form
            className="space-y-5"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-[#171717] mb-1.5"
              >
                Full name
              </label>

              <div className="relative">
                <User
                  size={16}
                  strokeWidth={1.75}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#96928A]"
                />

                <input
                  id="name"
                  type="text"
                  placeholder="Full name"
                  className={`w-full bg-white border rounded-[4px] py-2.5 pl-9 pr-3 text-sm text-[#171717] placeholder:text-[#96928A] outline-none transition-colors focus:ring-1 ${
                    errors.name
                      ? "border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/20"
                      : "border-[#D9D5CC] focus:border-[#171717] focus:ring-[#171717]/10"
                  }`}
                  {...register("name", {
                    required: "Name is required",
                  })}
                />
              </div>

              {errors.name && (
                <p className="text-xs text-[#B42318] mt-1.5">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#171717] mb-1.5"
              >
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={16}
                  strokeWidth={1.75}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#96928A]"
                />

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className={`w-full bg-white border rounded-[4px] py-2.5 pl-9 pr-3 text-sm text-[#171717] placeholder:text-[#96928A] outline-none transition-colors focus:ring-1 ${
                    errors.email
                      ? "border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/20"
                      : "border-[#D9D5CC] focus:border-[#171717] focus:ring-[#171717]/10"
                  }`}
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
                <p className="text-xs text-[#B42318] mt-1.5">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[#171717] mb-1.5"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={16}
                  strokeWidth={1.75}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#96928A]"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className={`w-full bg-white border rounded-[4px] py-2.5 pl-9 pr-10 text-sm text-[#171717] placeholder:text-[#96928A] outline-none transition-colors focus:ring-1 ${
                    errors.password
                      ? "border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/20"
                      : "border-[#D9D5CC] focus:border-[#171717] focus:ring-[#171717]/10"
                  }`}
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
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#96928A] hover:text-[#171717] transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff size={16} strokeWidth={1.75} />
                  ) : (
                    <Eye size={16} strokeWidth={1.75} />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="text-xs text-[#B42318] mt-1.5">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* API Error */}
            {errorMsg && (
              <div className="bg-[#B42318]/5 border border-[#B42318]/30 rounded-[4px] px-3 py-2.5">
                <p className="text-sm text-[#B42318] text-center">
                  {errorMsg}
                </p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-[4px] bg-[#171717] text-sm font-medium text-white transition-colors hover:bg-[#30302E] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px bg-[#D9D5CC] flex-1" />
            <span className="text-xs text-[#96928A]">OR</span>
            <div className="h-px bg-[#D9D5CC] flex-1" />
          </div>

          {/* Login */}
          <p className="text-center text-sm text-[#6B6862]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-[#7A263A] hover:text-[#5F1D2D] transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
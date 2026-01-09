"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/Components/Ui/Button";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight } from "lucide-react";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">

      <nav className="relative z-10 container mx-auto px-6 py-6">
        <Link href="/" className="font-heading text-3xl font-bold tracking-tight text-foreground hover:text-primary transition-colors duration-300">
          club
        </Link>
      </nav>

      <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">


      <div className="relative z-10 w-full max-w-md">
        {/* Card */}
        <div
          className="relative p-8 md:p-10 rounded-3xl
          bg-white/5 backdrop-blur-2xl
          border border-white/10
          shadow-[0_25px_100px_rgba(0,0,0,0.7)]
          hover:border-sky-400/30
          transition-all duration-500"
        >

          {/* Header */}
          <div className="relative text-center mb-8">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
              {isLogin ? "Welcome back" : "Create account"}
            </h1>
            <p className="text-gray-400 text-sm">
              {isLogin
                ? "Sign in to manage your club"
                : "Start your club management journey"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative space-y-5">
            {!isLogin && (
                
              <div className="space-y-2">
                 <label className="text-sm font-medium text-gray-300">Name</label>
                <input
                icon={User}
                label="Full Name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                 className="w-full h-12 pl-12 pr-12 rounded-xl
                  bg-black/40 text-white
                  border border-white/10
                  placeholder:text-gray-500
                  focus:outline-none
                  focus:border-sky-400
                  focus:ring-1 focus:ring-sky-400
                  transition"
              />
              </div>
            )}

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Email</label>
                <input
              icon={Mail}
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full h-12 pl-12 pr-12 rounded-xl
                  bg-black/40 text-white
                  border border-white/10
                  placeholder:text-gray-500
                  focus:outline-none
                  focus:border-sky-400
                  focus:ring-1 focus:ring-sky-400
                  transition"
            />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value,
                    })
                  }
                  className="w-full h-12 pl-12 pr-12 rounded-xl
                  bg-black/40 text-white
                  border border-white/10
                  placeholder:text-gray-500
                  focus:outline-none
                  focus:border-sky-400
                  focus:ring-1 focus:ring-sky-400
                  transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="text-right">
                <button
                  type="button"
                  className="text-sm text-sky-400 hover:text-sky-300 transition"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              variant="pill"
              size="xl"
              className="w-full group
              bg-gradient-to-r from-sky-400 to-violet-500
              text-black font-semibold
              hover:shadow-[0_0_40px_rgba(56,189,248,0.6)]"
            >
              {isLogin ? "Sign In" : "Create Account"}
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-black text-gray-400">
                or continue with
              </span>
            </div>
          </div>

          {/* Social */}
          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="glass"
              size="lg"
              className="w-full hover:border-sky-400/30"
            >
              Google
            </Button>
            <Button
              variant="glass"
              size="lg"
              className="w-full hover:border-sky-400/30"
            >
              GitHub
            </Button>
          </div>

          {/* Switch */}
          <p className="text-center mt-8 text-gray-400 text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sky-400 hover:text-sky-300 font-medium transition"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center mt-6 text-xs text-gray-500">
          By continuing, you agree to our{" "}
          <a className="text-sky-400 hover:underline">Terms</a> &{" "}
          <a className="text-sky-400 hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
    </div>
  );
}

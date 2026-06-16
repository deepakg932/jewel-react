// src/pages/ForgotPassword.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  ArrowLeft,
  Send,
  CheckCircle,
  AlertCircle,
  Gem,
  Shield,
  Sparkles,
} from "lucide-react";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const validateEmail = () => {
    if (!email) {
      setError("Email is required");
      return false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateEmail()) {
      setIsLoading(true);
      setError("");
      
      // TODO: Replace with your actual API call
      // await apiService.forgotPassword(email);
      
      setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
      }, 1500);
    }
  };

  const benefits = [
    { icon: <Shield size={18} />, text: "Secure Recovery" },
    { icon: <Sparkles size={18} />, text: "Quick Process" },
    { icon: <Gem size={18} />, text: "24/7 Support" },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 py-12 px-4">
        <div className="max-w-md mx-auto">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-block group">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Gem className="w-8 h-8 text-amber-600" />
                <h1 className="text-3xl font-serif font-bold text-primary">
                  Jewel<span className="text-amber-600">React</span>
                </h1>
              </div>
            </Link>
          </div>

          {/* Success Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            
            <h2 className="text-2xl font-serif font-bold text-primary mb-3">
              Check Your Email
            </h2>
            
            <p className="text-gray-600 mb-6">
              We've sent a password reset link to{" "}
              <span className="font-semibold text-amber-600">{email}</span>
            </p>
            
            <div className="bg-amber-50 rounded-xl p-4 mb-6 text-left">
              <p className="text-sm text-gray-600">
                <strong>Didn't receive the email?</strong>
              </p>
              <ul className="text-xs text-gray-500 mt-2 space-y-1">
                <li>• Check your spam or junk folder</li>
                <li>• Make sure you entered the correct email address</li>
                <li>• Wait a few minutes and try again</li>
              </ul>
            </div>
            
            <button
              onClick={() => {
                setIsSubmitted(false);
                setEmail("");
              }}
              className="w-full bg-amber-600 text-white py-3 rounded-xl font-semibold hover:bg-amber-700 transition mb-3"
            >
              Resend Email
            </button>
            
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 text-amber-600 hover:text-amber-700 transition"
            >
              <ArrowLeft size={18} />
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block group">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Gem className="w-8 h-8 text-amber-600" />
              <h1 className="text-3xl font-serif font-bold text-primary">
                Jewel<span className="text-amber-600">React</span>
              </h1>
            </div>
            <div className="h-px w-0 bg-amber-500 transition-all duration-300 group-hover:w-full mx-auto"></div>
          </Link>
        </div>

        {/* Forgot Password Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left Side - Benefits & Features */}
            <div className="relative bg-gradient-to-br from-amber-700 to-amber-900 p-8 lg:p-10 text-white overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
              </div>

              <div className="relative z-10 h-full flex flex-col justify-center">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
                    <Gem className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-2">
                    Forgot Password?
                  </h3>
                  <p className="text-white/90 text-sm">
                    Don't worry, we've got you covered
                  </p>
                </div>

                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-white/10 rounded-xl backdrop-blur-sm"
                    >
                      <div>{benefit.icon}</div>
                      <span className="text-sm font-medium">{benefit.text}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 text-center">
                  <p className="text-xs text-white/70">
                    We'll send you instructions to reset your password
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="p-8 lg:p-10">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                  <Mail className="w-8 h-8 text-amber-600" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-primary">
                  Reset Password
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Enter your email to receive a reset link
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                        error
                          ? "border-red-400 focus:ring-red-100"
                          : "border-gray-200 focus:border-amber-400 focus:ring-amber-100"
                      }`}
                      placeholder="hello@example.com"
                    />
                  </div>
                  {error && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {error}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white py-3 rounded-xl font-semibold hover:from-amber-700 hover:to-amber-800 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Reset Link
                      <Send size={18} />
                    </>
                  )}
                </button>

                <div className="text-center">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 text-sm text-amber-600 hover:text-amber-700 transition"
                  >
                    <ArrowLeft size={16} />
                    Back to Sign In
                  </Link>
                </div>

                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-3 bg-white text-gray-500">
                      Need help?
                    </span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-xs text-gray-500">
                    Don't have an account?{" "}
                    <Link
                      to="/register"
                      className="text-amber-600 hover:text-amber-700 font-medium"
                    >
                      Create Account
                    </Link>
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Need assistance?{" "}
                    <Link
                      to="/contact"
                      className="text-amber-600 hover:text-amber-700"
                    >
                      Contact Support
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
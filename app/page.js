"use client";

import Image from "next/image";
import { Zap, Mail, Lock } from "lucide-react";
import { useState } from "react";

// --- Removed useTheme hook as we are forcing light theme ---

export default function Home() {
  // Theme logic is removed, only light theme is active
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem('isLoggedIn') === 'true';
    }
    return false;
  });
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleDashboardClick = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setShowLogin(true);
    } else {
      window.location.href = '/dashboard';
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    // Simple validation (you can replace this with actual authentication)
    if (email && password) {
      // For demo purposes, accept any non-empty credentials
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', email);
      setIsLoggedIn(true);
      setShowLogin(false);
      window.location.href = '/dashboard';
    } else {
      setError("Please enter both email and password");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
  };

  // Light-theme specific colors
  const primaryColor = "text-emerald-600";
  const ctaBgColor = "bg-emerald-600 hover:bg-emerald-700";
  const bgColor = "bg-white"; // Main background color
  const textColor = "text-gray-800"; // Main text color
  const subtleTextColor = "text-gray-500"; // Subtle text color

  return (
    // Set fixed light theme background and font
    <div className={`min-h-screen ${bgColor} font-sans transition-colors duration-300`}>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative border border-gray-100">
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>

            <div className="flex items-center justify-center mb-6">
              <Zap className={`w-10 h-10 ${primaryColor}`} />
            </div>

            <h2 className={`text-2xl font-bold text-center ${textColor} mb-2`}>
              Welcome Back
            </h2>
            <p className={`text-center ${subtleTextColor} mb-6`}>
              Sign in to access your dashboard
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium ${textColor} mb-1`}>
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                    placeholder="you@rezillion.com"
                  />
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium ${textColor} mb-1`}>
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {error && (
                <p className="text-red-600 text-sm">{error}</p>
              )}

              <button
                type="submit"
                className={`w-full py-3 text-white font-semibold rounded-lg transition-colors shadow-lg ${ctaBgColor}`}
              >
                Sign In
              </button>
            </form>

            <p className={`text-center text-sm ${subtleTextColor} mt-4`}>
              Need help? Contact IT support
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="py-4 px-4 sm:px-6 border-b border-gray-200 shadow-md sticky top-0 bg-white/95 backdrop-blur-sm z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <div className="flex items-center space-x-2">
            <Zap className={`w-7 h-7 ${primaryColor}`} />
            <span className={`text-xl font-bold ${textColor}`}>
              Rezillion Employee Portal
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className={`px-4 py-1.5 sm:px-5 sm:py-2 text-base font-medium ${textColor} border border-gray-200 hover:bg-gray-100 rounded-lg transition-colors`}
              >
                Logout
              </button>
            ) : null}

            <a
              href="/dashboard"
              onClick={handleDashboardClick}
              className={`px-4 py-1.5 sm:px-5 sm:py-2 text-base font-semibold text-white rounded-lg transition-colors shadow-md ${ctaBgColor}`}
            >
              Dashboard
            </a>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-32">

        <section className="text-center">
          <h1 className={`text-5xl md:text-7xl font-extrabold leading-tight tracking-tighter ${textColor} mb-6`}>
            Powering Our Team, <span className={primaryColor}>Sustaining Our Mission</span>
          </h1>

          <p className={`max-w-4xl mx-auto text-lg sm:text-xl ${subtleTextColor} mb-12`}>
            This is your centralized resource for growth, self-service HR, and collaboration,
            supporting Rezillions commitment to **Total Quality** in renewable energy.
          </p>

          <div className="flex justify-center mb-16 sm:mb-20">
            <a
              href="/portal/dashboard"
              onClick={handleDashboardClick}
              className={`px-8 py-3 sm:px-12 sm:py-4 text-lg sm:text-xl font-bold text-white rounded-full shadow-xl transition-all transform hover:scale-[1.03] ring-4 ring-emerald-200 ${ctaBgColor}`}
            >
              Access My Dashboard
            </a>
          </div>

          <div className="relative max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl ring-1 ring-gray-200 aspect-video">
            <Image
              src="/bg.jpg"
              alt="Conceptual representation of a digital network with energy flow, symbolizing data and sustainability"
              fill
              className="object-cover"
              priority={false}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1280px"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent flex items-end justify-center p-4 sm:p-8">
              <p className="text-white text-base sm:text-lg font-semibold drop-shadow-lg opacity-90">
                Connecting our people, powering our future.
              </p>
            </div>
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-gray-200 mt-16 sm:mt-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Rezillion Tech Private Limited. Internal Use Only.
        </div>
      </footer>
    </div>
  );
}
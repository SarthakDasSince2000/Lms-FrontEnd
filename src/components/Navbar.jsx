// Navbar.jsx
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import LoginModal from "./LoginModal";
import SignupModal from "./SignupModal";
import { getCurrentUser, logout } from "../services/authService";

export default function Navbar() {
  // Modal state
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  // Mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const navigate = useNavigate();

  // Check if user is logged in from localStorage
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setIsLoggedIn(true);
      setCurrentUser(user);
    }
  }, []);

  // Listen for "open-signup" event (from Welcome.jsx CTA button)
  useEffect(() => {
    const handleOpenSignup = () => setIsSignupOpen(true);
    window.addEventListener("open-signup", handleOpenSignup);
    return () => window.removeEventListener("open-signup", handleOpenSignup);
  }, []);

  // Open login modal
  const openLogin = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };

  // Open signup modal
  const openSignup = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(true);
  };

  // Logout user
  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
    setCurrentUser(null);
    navigate("/"); // redirect to home
  };

  return (
    <>
      {/* Navbar main container */}
      <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          
          {/* Logo */}
          <div className="text-2xl font-extrabold tracking-wide cursor-pointer">
            LMS
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 text-lg font-medium">
            {["/", "/courses", "/about", "/contact"].map((path, idx) => {
              const names = ["Home", "Courses", "About", "Contact"];
              return (
                <NavLink
                  key={idx}
                  to={path}
                  className={({ isActive }) =>
                    `relative px-2 pb-1 transition-all duration-300 
                    ${
                      isActive
                        ? "text-cyan-300 font-semibold border-b-2 border-cyan-300"
                        : "hover:text-pink-300 hover:border-b-2 hover:border-pink-300"
                    }`
                  }
                >
                  {names[idx]}
                </NavLink>
              );
            })}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex space-x-4">
            {isLoggedIn ? (
              <>
                {/* Show welcome + profile + logout when logged in */}
                <span className="font-medium">
                  Welcome, {currentUser?.name || "Student"} 👋
                </span>
                <button
                  onClick={() => navigate("/profile")}
                  className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 transition-all duration-300"
                >
                  My Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 transition-all duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Show login/signup when logged out */}
                <button
                  onClick={openLogin}
                  className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 transition-all duration-300"
                >
                  Login
                </button>
                <button
                  onClick={openSignup}
                  className="px-4 py-2 rounded-md bg-yellow-400 text-black hover:bg-yellow-300 transition-all duration-300 shadow-md"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button (☰) */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu (Dropdown) */}
        {isMenuOpen && (
          <div className="md:hidden bg-indigo-700 px-4 py-3 space-y-3">
            <NavLink
              to="/"
              className="block px-2 py-1 transition-all duration-300 hover:text-pink-300 hover:border-b-2 hover:border-pink-300"
            >
              Home
            </NavLink>
            <NavLink
              to="/courses"
              className="block px-2 py-1 transition-all duration-300 hover:text-pink-300 hover:border-b-2 hover:border-pink-300"
            >
              Courses
            </NavLink>
            <NavLink
              to="/about"
              className="block px-2 py-1 transition-all duration-300 hover:text-pink-300 hover:border-b-2 hover:border-pink-300"
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className="block px-2 py-1 transition-all duration-300 hover:text-pink-300 hover:border-b-2 hover:border-pink-300"
            >
              Contact
            </NavLink>

            {isLoggedIn ? (
              <>
                <button
                  onClick={() => navigate("/profile")}
                  className="block w-full text-left hover:text-pink-300 hover:border-b-2 hover:border-pink-300"
                >
                  My Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left mt-2 hover:text-pink-300 hover:border-b-2 hover:border-pink-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={openLogin}
                  className="block w-full text-left hover:text-pink-300 hover:border-b-2 hover:border-pink-300"
                >
                  Login
                </button>
                <button
                  onClick={openSignup}
                  className="block w-full text-left hover:text-pink-300 hover:border-b-2 hover:border-pink-300"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        )}
      </nav>

      {/* Modals */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSwitchToSignup={openSignup}
      />
      <SignupModal
        isOpen={isSignupOpen}
        onClose={() => setIsSignupOpen(false)}
        onSwitchToLogin={openLogin}
      />
    </>
  );
}

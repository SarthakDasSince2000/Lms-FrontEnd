import { useState } from "react";
import { login } from "../services/authService";

export default function LoginModal({ isOpen, onClose, onSwitchToSignup }) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleLogin = async () => {
    try {
      await login(identifier, password);
      setError("");
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        window.location.reload();
      }, 4000);
    } catch (err) {
      setError(err.message || "Login failed. Try again.");
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 w-96 relative shadow-xl border border-white/30"
        onClick={(e) => e.stopPropagation()}
      >
        <h1 className="text-2xl font-bold text-indigo-600 mb-4 flex items-center">
          <span className="h-4 w-4 bg-indigo-600 rounded-full mr-2" />
          Login
        </h1>
        <p className="text-gray-500 mb-4 text-sm">
          Sign in with email or username
        </p>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-700 flex items-center justify-center animate-fade-in">
            ✅ Login successful! Welcome back!
          </div>
        )}

        {!success && (
          <>
            <div className="mb-3">
              <label className="block text-sm mb-1">Email or Username</label>
              <input
                type="text"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter your email or username"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm mb-1">Password</label>
              <input
                type="password"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Sign in
            </button>
          </>
        )}

        {!success && (
          <p className="text-center text-sm text-gray-500 mt-4">
            Don’t have an account?{" "}
            <button
              onClick={() => {
                onClose();
                onSwitchToSignup();
              }}
              className="text-indigo-600 hover:underline"
            >
              Sign up
            </button>
          </p>
        )}

        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-indigo-600 text-xl"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

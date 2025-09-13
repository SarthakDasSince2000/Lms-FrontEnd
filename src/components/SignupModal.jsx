import { useState } from "react";
import { signup } from "../services/authService";

export default function SignupModal({ isOpen, onClose, onSwitchToLogin }) {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    if (!form.name || !form.username || !form.email || !form.password) {
      setError("Please fill all required fields");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await signup(form);
      setError("");
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        window.location.reload();
      }, 4000);
    } catch (err) {
      setError(err.message || "Signup failed. Try again.");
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
          Sign up
        </h1>
        <p className="text-gray-500 mb-4 text-sm">Create your account</p>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-700 flex items-center justify-center animate-fade-in">
            ✅ Registration successful!
          </div>
        )}

        {!success && (
          <>
            <div className="mb-3">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="mb-3">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="mb-3">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="mb-3">
              <input
                type="tel"
                name="phone"
                placeholder="Phone (optional)"
                value={form.phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="mb-4">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <button
              onClick={handleSignup}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Register
            </button>
          </>
        )}

        {!success && (
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{" "}
            <button
              onClick={() => {
                onClose();
                onSwitchToLogin();
              }}
              className="text-indigo-600 hover:underline"
            >
              Sign in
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

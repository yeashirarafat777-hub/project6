import React, { useState } from "react";
import { useUser } from "../contexts/UserContext";
import { FaEnvelope, FaLock, FaTimes } from "react-icons/fa";

const LoginModal = ({ isOpen, onClose }) => {
  const { login } = useUser();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setStatus("error");
      setMessage("❌ Please fill all fields.");
      return;
    }

    setLoading(true);
    setMessage("");
    setStatus("");

    try {
      const userName =
        formData.email.split("@")[0].charAt(0).toUpperCase() +
        formData.email.split("@")[0].slice(1);

      login({ name: userName, email: formData.email });

      setStatus("success");
      setMessage("✅ Login successful!");

      setTimeout(() => {
        onClose();
        // Redirect manually or show account section
        window.location.href = "#account";
      }, 1000);
    } catch {
      setStatus("error");
      setMessage("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Modal বন্ধ হলে form reset
  React.useEffect(() => {
    if (!isOpen) {
      setFormData({ email: "", password: "" });
      setMessage("");
      setStatus("");
      setLoading(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70">
      <div className="bg-[#222222]/95 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md text-white border border-white/20 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute text-gray-400 transition-colors top-4 right-4 hover:text-white"
        >
          <FaTimes className="text-xl" />
        </button>

        <h2 className="mb-6 text-3xl font-bold text-center">
          Welcome <span className="text-[#FF6B3C]">Back</span>
        </h2>

        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <div className="flex items-center gap-3 pb-2 border-b border-gray-600">
            <FaEnvelope className="text-[#FF6B3C] text-xl" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="flex-1 text-gray-200 placeholder-gray-400 bg-transparent outline-none"
              required
            />
          </div>

          <div className="flex items-center gap-3 pb-2 border-b border-gray-600">
            <FaLock className="text-[#FF6B3C] text-xl" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="flex-1 text-gray-200 placeholder-gray-400 bg-transparent outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#FF6B3C] text-white font-semibold py-3 rounded-full mt-2 hover:bg-[#e65b2a] transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Logging In..." : "Log In"}
          </button>
        </form>

        {message && (
          <div
            className={`mt-4 text-center text-sm font-medium px-4 py-2 rounded-lg transition-all duration-500 ${
              status === "success"
                ? "bg-green-500/20 text-green-300"
                : "bg-red-500/20 text-red-300"
            }`}
          >
            {message}
          </div>
        )}

        <p className="mt-6 text-sm text-center text-gray-400">
          Don't have an account?{" "}
          <span
            onClick={() => {
              onClose();
              // Show signup modal or redirect
              alert("Sign up functionality would go here");
            }}
            className="text-[#FF6B3C] font-semibold cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
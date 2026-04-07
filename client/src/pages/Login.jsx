import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import Antigravity from "../ui/backgrounds/Antigravity";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  // ================= LOGIN =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("adminEmail", res.data.admin.email);

      navigate("/admin-dashboard-control");
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  // ================= RESET PASSWORD =================
  const sendReset = async () => {
    try {
      setLoading(true);
      setMsg("");

      await API.post("/auth/forgot-password", { email: resetEmail });

      setMsg("Reset link sent to your email ✅");
    } catch {
      setMsg("Email not found ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex justify-center items-center text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Antigravity
          count={700}
          magnetRadius={8}
          ringRadius={10}
          waveSpeed={2}
          waveAmplitude={2}
          particleSize={1.8}
          lerpSpeed={0.25}
          color="#5227FF"
          autoAnimate
          particleVariance={2}
          rotationSpeed={1.5}
          depthFactor={2}
          pulseSpeed={8}
          particleShape="capsule"
          fieldStrength={25}
        />
      </div>

      {/* CARD */}
      <form
        onSubmit={handleSubmit}
        className="backdrop-blur-xl bg-white/5 border border-white/10
                   shadow-[0_0_60px_rgba(82,39,255,0.25)]
                   p-10 rounded-3xl w-80"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Admin Login
        </h2>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-2 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* EMAIL */}
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full bg-black/40 border border-white/10
                     focus:border-purple-500
                     p-3 mb-4 rounded-xl outline-none transition"
          required
        />

        {/* PASSWORD */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full bg-black/40 border border-white/10
                     focus:border-purple-500
                     p-3 mb-2 rounded-xl outline-none transition"
          required
        />

        {/* FORGOT PASSWORD */}
        <p
          onClick={() => setShowReset(true)}
          className="text-sm text-purple-400 mb-6 cursor-pointer hover:underline"
        >
          Forgot Password?
        </p>

        {/* LOGIN BUTTON */}
        <button
          disabled={loading}
          className="w-full py-3 rounded-xl font-semibold
                     bg-gradient-to-r from-purple-600 to-indigo-600
                     hover:scale-[1.03] active:scale-95 transition
                     shadow-lg shadow-purple-700/30
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {/* RESET MODAL */}
      {showReset && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-gray-900 p-8 rounded-2xl w-80 border border-white/10">

            <h3 className="text-xl font-bold mb-4 text-center">
              Reset Password
            </h3>

            <input
              placeholder="Enter email"
              onChange={(e) => setResetEmail(e.target.value)}
              className="w-full p-3 rounded-lg bg-black/40 border border-white/10 mb-4"
            />

            <button
              onClick={sendReset}
              disabled={loading}
              className="w-full bg-purple-600 py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            {msg && (
              <p className="text-sm mt-4 text-center text-green-400">
                {msg}
              </p>
            )}

            <button
              onClick={() => setShowReset(false)}
              className="mt-4 w-full text-gray-400"
            >
              Cancel
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
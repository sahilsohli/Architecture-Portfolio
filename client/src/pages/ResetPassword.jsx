import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      await API.post(`/auth/reset-password/${token}`, { password });

      alert("Password reset successful!");
      navigate("/login");

    } catch (err) {
      alert("Invalid or expired link");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-xl w-80"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Reset Password
        </h2>

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full border p-3 mb-6 rounded-xl"
          required
        />

        <button className="w-full bg-black text-white py-3 rounded-xl">
          Reset Password
        </button>
      </form>

    </div>
  );
};

export default ResetPassword;

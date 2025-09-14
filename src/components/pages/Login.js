
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../index.css";

export default function Login() {
  const [role, setRole] = useState("farmer");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === "admin") navigate("/admin");
    else navigate("/"); 
  };

  return (
    <div
      className="login-page min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600790058366-8c2a66b0c8ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="login-overlay bg-black bg-opacity-60 p-6 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
          🌱 CropCare Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="input-group">
            <label>Email</label>
            <input type="email" required className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"/>
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" required className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"/>
          </div>
          <div className="input-group">
            <label>Login as</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
            >
              <option value="farmer">👨‍🌾 Farmer</option>
              <option value="admin">🛠️ Admin</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Login
          </button>
        </form>
        <p className="text-center text-sm text-white mt-4">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-green-300 font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

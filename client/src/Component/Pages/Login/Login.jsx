import React, { useState } from "react";
import axios from "axios";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Login.css";
import loginImage from "../Login/login.png";

const Login = () => {
  const [input, setInput] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://127.0.0.1:8080/api/login", {
        input,
        password,
      });

      if (response.data.message.toLowerCase().includes("login successful")) {
        toast.success("Login successful!", { autoClose: 2000 });

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("userId", response.data.userId);
        localStorage.setItem("role", response.data.role);

        setTimeout(() => {
          navigate(response.data.role === "admin" ? "/admin-dashboard/adminhome" : "/client-dashboard");
        }, 2000);
      } else {
        toast.error(response.data.message || "Unexpected response from the server.");
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || "Login failed. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="custom-login-container">
      <ToastContainer />

      {/* Left - Image Section */}
      <div className="custom-login-left">
        <img src={loginImage} alt="Login" className="custom-login-image" />
      </div>

      {/* Right - Form Section */}
      <div className="custom-login-right">
        <div className="custom-login-box">
          <h2 className="custom-login-title">Sign In</h2>
          <p className="custom-login-subtitle">Access your account</p>

          <form onSubmit={handleSubmit} className="custom-login-form">
            <div className="custom-form-group">
              <label htmlFor="input" className="custom-form-label">Username or Email</label>
              <input
                type="text"
                id="input"
                name="input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                required
                className="custom-login-input"
                placeholder="Enter username or email"
              />
            </div>

            <div className="custom-form-group">
              <label htmlFor="password" className="custom-form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="custom-login-input"
                placeholder="Enter your password"
              />
            </div>

            <button type="submit" className="custom-login-button">Login</button>

            <div className="custom-login-links">
              <RouterLink to="/forgot-password" className="custom-forgot-password">Forgot Password?</RouterLink>
              <RouterLink to="/register" className="custom-register-link">Create an account</RouterLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

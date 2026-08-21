// src/components/Login.js
import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";

function Login() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await axios.post("/auth/login", formData);
      localStorage.setItem("token", response.data.token);
      navigate("/chat");
    } catch (err) {
      setError("Couldn't sign you in — check your username and password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Good to see you again."
      blurb="Pick up right where you left off — your conversations are waiting."
      footNote="No account yet? Signing up takes about thirty seconds."
    >
      <button className="auth-back" onClick={() => navigate("/")}>
        ← Back
      </button>
      <h2>Log in</h2>
      <p className="auth-sub">Enter your details to continue.</p>

      <form onSubmit={handleLogin}>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="e.g. suraj.dev"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            autoComplete="username"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            autoComplete="current-password"
            required
          />
        </div>

        <div className="auth-row-between">
          <button
            type="button"
            className="link-quiet"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot password?
          </button>
        </div>

        {error && <p className="auth-status" style={{ color: "var(--danger)" }}>{error}</p>}

        <button type="submit" className="btn-solid" disabled={submitting}>
          {submitting ? "Signing in…" : "Log in"}
        </button>
      </form>

      <div className="auth-switch">
        Don't have an account? <a href="/signup">Sign up</a>
      </div>
    </AuthLayout>
  );
}

export default Login;

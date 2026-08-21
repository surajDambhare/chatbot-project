// src/components/Signup.js
import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";

function Signup() {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await axios.post("/auth/signup", formData);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data || "Signup didn't go through — that username or email may already be taken.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="First time here"
      title="Let's set up your account."
      blurb="Takes under a minute. No credit card, no spam — just a username and a password."
      footNote="Already signed up? Head to the login page instead."
    >
      <button className="auth-back" onClick={() => navigate("/")}>
        ← Back
      </button>
      <h2>Create your account</h2>
      <p className="auth-sub">Choose a username and password to get started.</p>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="signup-username">Username</label>
          <input
            id="signup-username"
            type="text"
            placeholder="e.g. suraj.dev"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            autoComplete="username"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            autoComplete="email"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            type="password"
            placeholder="Something you'll remember"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>

        {error && <p className="auth-status" style={{ color: "var(--danger)" }}>{error}</p>}

        <button type="submit" className="btn-solid" disabled={submitting}>
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </form>

      <div className="auth-switch">
        Already have an account? <a href="/login">Log in</a>
      </div>
    </AuthLayout>
  );
}

export default Signup;

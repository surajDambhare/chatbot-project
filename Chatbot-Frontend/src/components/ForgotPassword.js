// src/components/ForgotPassword.js
import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post("/auth/forgot-password", { email });
      setStatus("If that email's on file, a reset link is on its way.");
    } catch (err) {
      setStatus("Something went wrong sending the link. Try again in a bit.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Locked out?"
      title="Let's get you back in."
      blurb="Tell us the email on your account and we'll send a link to reset your password."
    >
      <button className="auth-back" onClick={() => navigate("/login")}>
        ← Back to login
      </button>
      <h2>Reset your password</h2>
      <p className="auth-sub">We'll email you a link to choose a new one.</p>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="reset-email">Email address</label>
          <input
            id="reset-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </div>

        <button type="submit" className="btn-solid" disabled={submitting}>
          {submitting ? "Sending…" : "Send reset link"}
        </button>
      </form>

      {status && <p className="auth-status">{status}</p>}
    </AuthLayout>
  );
}

export default ForgotPassword;

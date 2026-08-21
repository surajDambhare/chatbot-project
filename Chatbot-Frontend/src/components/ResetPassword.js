// src/components/ResetPassword.js
import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setIsError(true);
      setStatus("Those passwords don't match.");
      return;
    }

    setSubmitting(true);
    setStatus("");
    try {
      const response = await axios.post("/auth/reset-password", { token, newPassword });
      setIsError(false);
      setStatus(response.data.message || "Password updated. You can log in now.");
      setDone(true);
    } catch (err) {
      setIsError(true);
      setStatus(err.response?.data?.message || "That reset link didn't work. Try requesting a new one.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!token) {
    return (
      <AuthLayout
        eyebrow="Locked out?"
        title="Let's get you back in."
        blurb="This page needs a reset link — the kind we email you."
      >
        <h2>Missing reset token</h2>
        <p className="auth-sub">
          This link looks incomplete. Head back and request a fresh one.
        </p>
        <Link to="/forgot-password" className="btn-solid" style={{ display: "inline-block", textAlign: "center", textDecoration: "none" }}>
          Request a new link
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      eyebrow="Almost there"
      title="Choose a new password."
      blurb="Pick something you haven't used before on this account."
    >
      <button className="auth-back" onClick={() => navigate("/login")}>
        ← Back to login
      </button>
      <h2>Set a new password</h2>
      <p className="auth-sub">This link is valid for 30 minutes from when it was sent.</p>

      {!done ? (
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="new-password">New password</label>
            <input
              id="new-password"
              type="password"
              placeholder="Something new"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="confirm-password">Confirm password</label>
            <input
              id="confirm-password"
              type="password"
              placeholder="Type it again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          {status && (
            <p className="auth-status" style={isError ? { color: "var(--danger)" } : undefined}>
              {status}
            </p>
          )}

          <button type="submit" className="btn-solid" disabled={submitting}>
            {submitting ? "Updating…" : "Update password"}
          </button>
        </form>
      ) : (
        <>
          <p className="auth-status">{status}</p>
          <button className="btn-solid" onClick={() => navigate("/login")}>
            Go to login
          </button>
        </>
      )}
    </AuthLayout>
  );
}

export default ResetPassword;

// src/components/AuthLayout.js
import React from "react";
import { Link } from "react-router-dom";
import "./auth.css";


function AuthLayout({ eyebrow, title, blurb, footNote, children }) {
  return (
    <div className="auth-shell">
      <div className="auth-brand">
        <div className="auth-brand-inner">
          <Link to="/" className="auth-wordmark">Assistly</Link>
          <div className="auth-brand-copy">
            <span className="eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{blurb}</p>
          </div>
          {footNote && <div className="auth-footnote">{footNote}</div>}
        </div>
        <div className="auth-brand-texture" aria-hidden="true" />
      </div>

      <div className="auth-panel">
        <div className="auth-card">{children}</div>
      </div>
    </div>
  );
}

export default AuthLayout;

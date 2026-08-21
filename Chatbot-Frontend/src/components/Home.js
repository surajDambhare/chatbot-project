import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./home.css";
import botImage from "../images/1000290727.png";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      <nav className="navbar">
        <Link to="/" className="logo">Assistly</Link>
        <ul className="nav-list">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/signup">Sign up</Link></li>
          <li><Link to="/login" className="nav-cta">Log in</Link></li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">A chat assistant, not a chatbot script</span>
          <h1>Conversations that actually go somewhere.</h1>
          <p>
            Assistly answers in real sentences, remembers the thread of what
            you're asking, and doesn't fall apart the moment you go off-script.
            Ask it something, and see what it does with it.
          </p>
          <div className="buttons">
            <button className="btn-primary" onClick={() => navigate("/signup")}>
              Start chatting — it's free
            </button>
            <button className="btn-secondary" onClick={() => navigate("/login")}>
              I already have an account
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img src={botImage} alt="Assistly" />
        </div>
      </section>

      <section className="why-choose">
        <div className="section-head">
          <span className="eyebrow">Why it's different</span>
          <h2>Built to be useful, not just novel</h2>
          <p className="subtitle">
            No canned menu of buttons pretending to be intelligence — just a
            straight conversation, whenever you need one.
          </p>
        </div>

        <div className="showcase-grid">
          <div className="showcase-panel">
            <h3>Reads like a person</h3>
            <p>Plain, direct answers — written the way you'd want a colleague to explain something.</p>
            <div className="mock-card mock-chat">
              <div className="mock-bubble mock-bubble-user">Kal tak refund mil jaayega?</div>
              <div className="mock-bubble mock-bubble-bot">Haan — refunds usually 3–5 din mein process ho jaate hain.</div>
            </div>
          </div>

          <div className="showcase-panel">
            <h3>Genuinely dynamic</h3>
            <p>Every reply is generated on the spot — not pulled from a fixed list of pre-written answers.</p>
            <div className="mock-card mock-generate">
              <span className="mock-tag">Writing a reply</span>
              <div className="mock-typing"><span></span><span></span><span></span></div>
              <div className="mock-skeleton-line" />
              <div className="mock-skeleton-line short" />
            </div>
          </div>

          <div className="showcase-panel">
            <h3>Always on</h3>
            <p>3 a.m. or 3 p.m., Assistly is awake. No queues, no "we'll get back to you."</p>
            <div className="mock-card mock-status">
              <span className="mock-dot" />
              <div>
                <strong>Assistly</strong>
                <span className="mock-status-sub">Online · replies in seconds</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="section-head">
          <span className="eyebrow">Getting started</span>
          <h2>Three steps, under a minute</h2>
          <p className="subtitle">No onboarding tour required.</p>
        </div>
        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>
            <h3>Create an account</h3>
            <p>Pick a username and a password. That's the whole form.</p>
          </div>
          <div className="step">
            <div className="step-number">02</div>
            <h3>Say hello</h3>
            <p>Open the chat and ask whatever's actually on your mind.</p>
          </div>
          <div className="step">
            <div className="step-number">03</div>
            <h3>Keep going</h3>
            <p>Follow up, push back, change the subject — it keeps up.</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <span className="eyebrow">Ready when you are</span>
        <h2>Give it something to work with.</h2>
        <p>Sign up, ask your first question, and judge it from there.</p>
        <div className="cta-buttons">
          <button className="btn-primary" onClick={() => navigate("/signup")}>Create an account</button>
          <button className="btn-outline" onClick={() => navigate("/login")}>Log in</button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            <h3>Assistly</h3>
            <p>A chat assistant built to be worth talking to.</p>
          </div>
          <div className="footer-links">
            <h4>Quick links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/signup">Sign up</Link></li>
              <li><Link to="/login">Log in</Link></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Get in touch</h4>
            <p>support@assistly.app</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Assistly.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

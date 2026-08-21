// src/components/Chat.js
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Chat.css";

function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || sending) return;

    setMessages((prev) => [...prev, { user: "You", text }]);
    setInput("");
    setSending(true);

    try {
      const response = await api.post("/chat/message", { message: text });
      setMessages((prev) => [
        ...prev,
        { user: "Bot", text: response.data.message },
      ]);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) {
        setMessages((prev) => [
          ...prev,
          { user: "Bot", text: "Your session's expired — log in again to keep chatting.", isError: true },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { user: "Bot", text: "That didn't go through. Give it another try.", isError: true },
        ]);
      }
    } finally {
      setSending(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="chat-page">
      <header className="chat-header">
        <span className="chat-logo">Assistly</span>
        <button className="chat-logout" onClick={handleLogout}>
          Log out
        </button>
      </header>

      <div className="chat-body">
        <div className="chat-panel">
          <div className="chat-messages">
            {messages.length === 0 && (
              <div className="chat-empty">
                <p className="eyebrow">Start the conversation</p>
                <p>Ask something — anything. There's no script to follow here.</p>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`chat-row ${msg.user === "You" ? "chat-row-user" : "chat-row-bot"}`}
              >
                <div
                  className={`chat-bubble ${msg.user === "You" ? "chat-bubble-user" : "chat-bubble-bot"} ${msg.isError ? "chat-bubble-error" : ""}`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {sending && (
              <div className="chat-row chat-row-bot">
                <div className="chat-bubble chat-bubble-bot chat-typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          <div className="chat-input-bar">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message…"
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              disabled={sending}
            />
            <button onClick={sendMessage} disabled={sending || !input.trim()}>
              Send
            </button>
          </div>
        </div>

        <aside className="chat-sidebar">
          <span className="eyebrow">About this chat</span>
          <h3>Assistly</h3>
          <p>
            Answers are generated fresh for each message — not pulled from a
            fixed script. Ask a follow-up, change the subject, push back;
            it'll keep up.
          </p>
        </aside>
      </div>
    </div>
  );
}

export default Chat;

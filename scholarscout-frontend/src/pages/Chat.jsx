import React, { useState, useEffect } from "react";
import api from "../api";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const loadChat = async () => {
    const res = await api.get("/chat");
    setMessages(res.data);
  };

  useEffect(() => {
    loadChat();
  }, []);

  const sendMessage = async () => {
    const res = await api.post("/chat", { message: input });
    setMessages(res.data);
    setInput("");
  };

  return (
    <div>
      <h2>AI Chat</h2>

      <div style={{ height: "400px", overflowY: "scroll" }}>
        {messages.map((msg, i) => (
          <div key={i}>
            <b>{msg.role === "user" ? "You" : "AI"}:</b> {msg.text}
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
import React, { useEffect, useState, useRef } from "react";
import io, { type Socket } from "socket.io-client";

const ENDPOINT = "http://localhost:5000";

interface Message {
  _id?: string;
  sender: string;
  content: string;
  createdAt?: string;
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sender, setSender] = useState("");
  const socketRef = useRef<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const socket = io(ENDPOINT);
    socketRef.current = socket;
    socket.on("chatHistory", (msgs: Message[]) => {
      setMessages(msgs);
    });
    socket.on("newMessage", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });
    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !sender.trim()) return;
    const msg: Message = { sender, content: input };
    socketRef.current?.emit("sendMessage", msg);
    setInput("");
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>RealTime Chat App</h2>
      <div style={{ border: "1px solid #ccc", height: 400, overflowY: "auto", padding: 10, background: "#fafafa" }}>
        {messages.map((msg, idx) => (
          <div key={msg._id || `msg-${idx}`} style={{ margin: "10px 0" }}>
            <b>{msg.sender}:</b> {msg.content}
            <div style={{ fontSize: 10, color: "#888" }}>{msg.createdAt ? new Date(msg.createdAt).toLocaleString() : ""}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMessage} style={{ marginTop: 10, display: "flex", gap: 8 }}>
        <input
          type="text"
          placeholder="Your name"
          value={sender}
          onChange={e => setSender(e.target.value)}
          style={{ flex: 1 }}
        />
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{ flex: 2 }}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default App;
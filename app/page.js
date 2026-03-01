"use client";

import { useEffect, useState, useRef } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

const MESSAGES_COLLECTION = "messages";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [userName, setUserName] = useState("");
  const [inputText, setInputText] = useState("");
  const [isReady, setIsReady] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const q = query(
      collection(db, MESSAGES_COLLECTION),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e?.preventDefault();
    const text = inputText.trim();
    const user = userName.trim() || "Anonymous";
    if (!text) return;

    try {
      await addDoc(collection(db, MESSAGES_COLLECTION), {
        text,
        user,
        createdAt: serverTimestamp(),
      });
      setInputText("");
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp?.toDate) return "";
    const d = timestamp.toDate();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  if (!isReady) {
    return (
      <main className="splash">
        <div className="splash-card">
          <h1>Real-time Chat</h1>
          <p>Enter your name to start chatting</p>
          <input
            type="text"
            placeholder="Your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && setIsReady(true)}
            maxLength={32}
            autoFocus
          />
          <button type="button" onClick={() => setIsReady(true)}>
            Join chat
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="chat-layout">
      <header className="chat-header">
        <h1>Real-time Chat</h1>
        <span className="user-badge">{userName || "Anonymous"}</span>
      </header>

      <div className="messages-container">
        {messages.length === 0 && (
          <p className="empty-state">No messages yet. Say hello!</p>
        )}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${msg.user === (userName || "Anonymous") ? "sent" : "received"}`}
          >
            <span className="message-user">{msg.user}</span>
            <span className="message-text">{msg.text}</span>
            {msg.createdAt?.toDate && (
              <span className="message-time">{formatTime(msg.createdAt)}</span>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form className="input-area" onSubmit={sendMessage}>
        <input
          type="text"
          placeholder="Type a message..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          maxLength={500}
        />
        <button type="submit" disabled={!inputText.trim()}>
          Send
        </button>
      </form>
    </main>
  );
}

import { useState, useEffect, useCallback } from "react";
import { sendMessage, resetConversation, setUserInfo } from "@/services/chatbotApi";

const STORAGE_KEY = "chatbot-history";
const USER_KEY = "chatbot-user";

function makeWelcome(name) {
  return {
    id: `welcome-${Date.now()}`,
    text: name
      ? `Hello ${name}! I am the NUB Assistant. How can I help you today?`
      : "Hello! I am the NUB Assistant. How can I help you today?",
    sender: "bot",
    timestamp: new Date().toISOString(),
  };
}

function loadHistory() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function loadUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function useChat() {
  const [messages, setMessages] = useState([makeWelcome()]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [chatUser, setChatUser] = useState(null); // null = show form

  // Restore history + user on first render
  useEffect(() => {
    const savedUser = loadUser();
    if (savedUser) {
      setChatUser(savedUser);
      setUserInfo(savedUser);
    }

    const saved = loadHistory();
    if (saved && Array.isArray(saved) && saved.length > 0) {
      setMessages(saved);
    }
    setHydrated(true);
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // ignore storage errors
    }
  }, [messages, hydrated]);

  const startSession = useCallback((info) => {
    setChatUser(info);
    setUserInfo(info);
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(info));
    } catch {
      // ignore
    }
    setMessages([makeWelcome(info.name)]);
  }, []);

  const sendUserMessage = useCallback(
    async (text) => {
      const trimmed = (text ?? input).trim();
      if (!trimmed || loading) return;

      const userMsg = {
        id: `user-${Date.now()}`,
        text: trimmed,
        sender: "user",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setLoading(true);

      const data = await sendMessage(trimmed);

      const botMsg = {
        id: `bot-${Date.now()}`,
        text: data.reply,
        sender: "bot",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, botMsg]);
      setLoading(false);
    },
    [input, loading]
  );

  const clearHistory = useCallback(() => {
    setChatUser(null);
    setMessages([makeWelcome()]);
    resetConversation();
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {
      // ignore
    }
  }, []);

  return {
    messages,
    input,
    setInput,
    sendUserMessage,
    loading,
    clearHistory,
    chatUser,
    startSession,
  };
}

"use client";
import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { useChat } from "@/hooks/useChat";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import QuickReplies from "./QuickReplies";
import PreChatForm from "./PreChatForm";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [botEnabled, setBotEnabled] = useState(true);
  const [statusChecked, setStatusChecked] = useState(false);
  const {
    messages, input, setInput, sendUserMessage,
    loading, clearHistory, chatUser, startSession,
  } = useChat();

  useEffect(() => {
    fetch("/api/bot-status")
      .then((r) => r.json())
      .then((data) => {
        setBotEnabled(data.enabled !== false);
        setStatusChecked(true);
      })
      .catch(() => setStatusChecked(true));
  }, []);

  if (!statusChecked || !botEnabled) return null;

  const unreadCount = isOpen ? 0 : messages.filter((m) => m.sender === "bot").length;

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
  };

  const handleClose = () => setIsOpen(false);
  const handleMinimize = () => setIsMinimized((v) => !v);

  const handleQuickReply = (text) => {
    sendUserMessage(text);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          id="chatbot-trigger"
          className="chat-trigger"
          onClick={handleOpen}
          aria-label="Open NUB Assistant chatbot"
          title="NUB Assistant"
        >
          <MessageCircle size={28} />
          {unreadCount > 0 && (
            <span className="unread-badge" aria-label={`${unreadCount} unread messages`}>
              {unreadCount}
            </span>
          )}
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div
          id="chat-panel"
          className={`chat-panel ${isMinimized ? "chat-panel--minimized" : ""}`}
          role="dialog"
          aria-label="NUB Assistant Chat"
          aria-modal="true"
        >
          <ChatHeader
            onClose={handleClose}
            onMinimize={handleMinimize}
            onClear={clearHistory}
            isMinimized={isMinimized}
          />

          {!isMinimized && (
            <>
              {!chatUser ? (
                <PreChatForm onSubmit={startSession} />
              ) : (
                <>
                  <ChatMessages messages={messages} loading={loading} />
                  <QuickReplies onSelect={handleQuickReply} />
                  <ChatInput
                    value={input}
                    onChange={setInput}
                    onSend={() => sendUserMessage()}
                    loading={loading}
                  />
                </>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}

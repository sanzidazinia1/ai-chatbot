import { useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

export default function ChatMessages({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="messages-area" role="log" aria-live="polite" aria-label="Chat messages">
      {messages.map((msg) => (
        <ChatMessage
          key={msg.id}
          message={msg.text}
          sender={msg.sender}
          timestamp={msg.timestamp}
        />
      ))}
      {loading && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}

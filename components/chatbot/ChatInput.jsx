import { useRef, useEffect } from "react";
import { SendHorizonal } from "lucide-react";

export default function ChatInput({ value, onChange, onSend, loading }) {
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
  }, [value]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim()) onSend();
    }
  };

  return (
    <div className="input-area">
      <div className="input-wrapper">
        <textarea
          ref={textareaRef}
          id="chat-input"
          className="chat-textarea"
          placeholder="Type a message…"
          value={value}
          rows={1}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Message input"
          disabled={loading}
        />
        <button
          id="send-btn"
          className="send-btn"
          onClick={onSend}
          disabled={!value.trim() || loading}
          aria-label="Send message"
          title="Send"
        >
          <SendHorizonal size={18} />
        </button>
      </div>
    </div>
  );
}

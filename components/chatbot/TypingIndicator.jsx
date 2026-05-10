export default function TypingIndicator() {
  return (
    <div className="message-row message-row--bot" aria-live="polite" aria-label="NUB Assistant is typing">
      <div className="message-avatar" aria-hidden="true">🎓</div>
      <div className="typing-bubble">
        <span className="typing-dot" style={{ animationDelay: "0ms" }} />
        <span className="typing-dot" style={{ animationDelay: "150ms" }} />
        <span className="typing-dot" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
}

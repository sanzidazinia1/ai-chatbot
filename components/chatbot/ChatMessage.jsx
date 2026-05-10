import { Copy, Check } from "lucide-react";
import { useState } from "react";

function formatTime(isoString) {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

function renderMarkdown(text) {
  // Split into lines
  const lines = text.split("\n");
  const elements = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="msg-list">
          {listItems.map((item, i) => (
            <li key={i}>{formatInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Bullet list item: * item or - item
    const bulletMatch = trimmed.match(/^[\*\-•]\s+(.+)/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      continue;
    }

    // Flush any pending list before non-list content
    flushList();

    // Empty line
    if (!trimmed) {
      elements.push(<br key={`br-${i}`} />);
      continue;
    }

    // Heading-like bold line (entire line is bold)
    if (/^\*\*(.+)\*\*\.?$/.test(trimmed)) {
      elements.push(
        <p key={`h-${i}`} className="msg-heading">
          {formatInline(trimmed)}
        </p>
      );
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={`p-${i}`} className="msg-para">
        {formatInline(trimmed)}
      </p>
    );
  }

  flushList();
  return elements;
}

function formatInline(text) {
  // Split by **bold** markers
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) {
      return <strong key={i}>{boldMatch[1]}</strong>;
    }
    return part;
  });
}

export default function ChatMessage({ message, sender, timestamp }) {
  const isUser = sender === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={`message-row ${isUser ? "message-row--user" : "message-row--bot"}`}>
      {!isUser && (
        <div className="message-avatar" aria-hidden="true">
          🎓
        </div>
      )}

      <div className="message-content">
        <div className={`message-bubble ${isUser ? "bubble--user" : "bubble--bot"}`}>
          <div className="message-text">
            {isUser ? message : renderMarkdown(message)}
          </div>
          <button
            className="copy-btn"
            onClick={handleCopy}
            aria-label="Copy message"
            title="Copy"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
          </button>
        </div>
        <span className={`message-time ${isUser ? "time--right" : "time--left"}`}>
          {formatTime(timestamp)}
        </span>
      </div>
    </div>
  );
}

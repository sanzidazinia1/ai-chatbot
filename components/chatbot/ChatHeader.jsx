import { Minus, Maximize2, X, Trash2 } from "lucide-react";

export default function ChatHeader({ onClose, onMinimize, onClear, isMinimized }) {
  const handleClear = () => {
    if (window.confirm("Clear all chat history? This cannot be undone.")) {
      onClear();
    }
  };

  return (
    <div className="chat-header" onClick={isMinimized ? onMinimize : undefined} style={isMinimized ? { cursor: "pointer" } : undefined}>
      <div className="flex items-center gap-3">
        {/* Bot Avatar */}
        <div className="bot-avatar" aria-hidden="true">
          <span className="avatar-emoji">🎓</span>
        </div>
        <div>
          <h2 className="bot-name">NUB Assistant</h2>
          <p className="bot-status">
            <span className="status-dot" aria-hidden="true" />
            Online
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="header-actions">
        {!isMinimized && (
          <button
            className="icon-btn"
            onClick={handleClear}
            aria-label="Clear chat history"
            title="Clear history"
          >
            <Trash2 size={16} />
          </button>
        )}
        <button
          className="icon-btn"
          onClick={(e) => { e.stopPropagation(); onMinimize(); }}
          aria-label={isMinimized ? "Expand chat" : "Minimize chat"}
          title={isMinimized ? "Expand" : "Minimize"}
        >
          {isMinimized ? <Maximize2 size={16} /> : <Minus size={16} />}
        </button>
        <button
          className="icon-btn close-btn"
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          aria-label="Close chat"
          title="Close"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

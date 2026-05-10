/**
 * chatbotApi.js
 * Sends user messages to the backend API and returns the bot reply.
 */

let conversationId = null;
let userInfo = null;

/**
 * Set user info to be sent with the first message of a session.
 */
export function setUserInfo(info) {
  userInfo = info;
}

/**
 * Send a message to the chat API and get the bot's reply.
 */
export async function sendMessage(message) {
  try {
    const body = { message, conversationId };

    // Send userInfo only on first message (when no conversationId yet)
    if (!conversationId && userInfo) {
      body.userInfo = userInfo;
    }

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    const data = await res.json();
    conversationId = data.conversationId;
    return { reply: data.reply };
  } catch (error) {
    console.error("Chat API error:", error);
    return {
      reply:
        "⚠️ Sorry, I'm having trouble connecting right now. Please try again in a moment.",
    };
  }
}

export function resetConversation() {
  conversationId = null;
  userInfo = null;
}

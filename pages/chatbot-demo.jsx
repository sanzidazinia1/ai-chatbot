import Head from "next/head";
import ChatWidget from "@/components/chatbot/ChatWidget";

export default function ChatbotDemo() {
  return (
    <>
      <Head>
        <title>University Assistant – Chatbot Demo</title>
        <meta
          name="description"
          content="Interactive chatbot for university information – built with Next.js and Tailwind CSS."
        />
      </Head>

      {/* Demo hero page */}
      <main className="demo-hero">
        <div className="demo-content">
          <div className="demo-badge">Live Demo</div>
          <h1 className="demo-title">University Assistant</h1>
          <p className="demo-subtitle">
            Your intelligent chatbot for admissions, courses, departments, and more.
            Click the chat button in the bottom-right corner to get started.
          </p>
          <ul className="demo-features">
            <li>⚡ Real-time responses</li>
            <li>💾 Persistent chat history</li>
            <li>🌙 Dark-mode ready</li>
            <li>📱 Mobile responsive</li>
          </ul>
        </div>
      </main>

      {/* Chatbot Widget – always rendered on top */}
      <ChatWidget />
    </>
  );
}

import "@/styles/globals.css";
import "@/styles/chatbot.css";
import Layout from "@/components/layout/Layout";
import ChatWidget from "@/components/chatbot/ChatWidget";
import { ToastProvider } from "@/components/admin/Toast";
import { useRouter } from "next/router";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isAdmin = router.pathname.startsWith("/admin");

  return (
    <ToastProvider>
      <div className={inter.className}>
        <Layout>
          <Component {...pageProps} />
          {!isAdmin && <ChatWidget />}
        </Layout>
      </div>
    </ToastProvider>
  );
}

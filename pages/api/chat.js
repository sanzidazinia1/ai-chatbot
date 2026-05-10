import { getDataSource } from "@/lib/db";
import { askGemini } from "@/lib/gemini";
import fs from "fs";
import path from "path";

function isBotEnabled() {
  try {
    const file = path.join(process.cwd(), "data", "bot-status.json");
    const data = JSON.parse(fs.readFileSync(file, "utf-8"));
    return data.enabled !== false;
  } catch {
    return true;
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message, conversationId, userInfo } = req.body;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }

  if (!isBotEnabled()) {
    return res.status(200).json({
      reply: "The NUB Assistant is currently offline. Please try again later or contact us at info@nub.ac.bd.",
      conversationId: conversationId || null,
      source: "offline",
    });
  }

  try {
    const ds = await getDataSource();
    const conversationRepo = ds.getRepository("Conversation");
    const messageRepo = ds.getRepository("Message");
    const knowledgeRepo = ds.getRepository("KnowledgeEntry");

    // Load or create conversation
    let conversation;
    if (conversationId) {
      conversation = await conversationRepo.findOneBy({ id: conversationId });
    }
    if (!conversation) {
      conversation = conversationRepo.create({
        userName: userInfo?.name || null,
        userEmail: userInfo?.email || null,
        userMobile: userInfo?.mobile || null,
      });
      conversation = await conversationRepo.save(conversation);
    }

    // Save user message
    const userMsg = messageRepo.create({
      conversation,
      sender: "user",
      text: message.trim(),
      source: null,
    });
    await messageRepo.save(userMsg);

    // Try keyword matching from knowledge base
    const lower = message.toLowerCase();
    const entries = await knowledgeRepo.find({ where: { isActive: true } });

    const matched = entries.find((entry) =>
      entry.keywords.some((kw) => lower.includes(kw.toLowerCase()))
    );

    let reply;
    let source;

    if (matched) {
      reply = matched.reply;
      source = "knowledge_base";
    } else {
      // Try AI fallback with recent conversation history
      let aiReply = null;
      try {
        const recentMessages = await messageRepo.find({
          where: { conversation: { id: conversation.id } },
          order: { createdAt: "DESC" },
          take: 10,
        });
        const history = recentMessages.reverse().slice(0, -1); // exclude current user msg
        aiReply = await askGemini(message.trim(), history);
      } catch (aiError) {
        console.error("Gemini AI error (falling back):", aiError.message);
      }

      if (aiReply) {
        reply = aiReply;
        source = "ai";
      } else {
        reply =
          "🤔 I'm not sure about that yet. You can ask me about:\n\n" +
          "• Admission & enrollment\n" +
          "• Courses & departments\n" +
          "• Fees & scholarships\n" +
          "• Library & hostels\n" +
          "• Contact information\n\n" +
          "Or contact us directly at info@nub.ac.bd.";
        source = "fallback";
      }
    }

    // Save bot reply
    const botMsg = messageRepo.create({
      conversation,
      sender: "bot",
      text: reply,
      source,
    });
    await messageRepo.save(botMsg);

    // Update conversation stats
    conversation.lastMessageAt = new Date();
    conversation.messageCount = (conversation.messageCount || 0) + 2;
    await conversationRepo.save(conversation);

    return res.status(200).json({
      reply,
      conversationId: conversation.id,
      source,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
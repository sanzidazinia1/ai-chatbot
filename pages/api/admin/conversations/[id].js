import { getDataSource } from "@/lib/db";
import { requireAuth } from "@/lib/middleware/auth";

async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { id } = req.query;
  const ds = await getDataSource();
  const conversationRepo = ds.getRepository("Conversation");
  const messageRepo = ds.getRepository("Message");

  const conversation = await conversationRepo.findOneBy({ id });
  if (!conversation) {
    return res.status(404).json({ error: "Conversation not found" });
  }

  const messages = await messageRepo.find({
    where: { conversation: { id } },
    order: { createdAt: "ASC" },
  });

  return res.status(200).json({ conversation, messages });
}

export default requireAuth(handler);

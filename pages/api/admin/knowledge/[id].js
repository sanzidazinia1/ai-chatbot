import { getDataSource } from "@/lib/db";
import { requireAuth } from "@/lib/middleware/auth";

async function handler(req, res) {
  const { id } = req.query;
  const ds = await getDataSource();
  const repo = ds.getRepository("KnowledgeEntry");

  const entry = await repo.findOneBy({ id });
  if (!entry) {
    return res.status(404).json({ error: "Entry not found" });
  }

  if (req.method === "PUT") {
    const { keywords, reply, category, isActive } = req.body;

    if (keywords !== undefined) {
      entry.keywords = Array.isArray(keywords) ? keywords : keywords.split(",").map((k) => k.trim());
    }
    if (reply !== undefined) entry.reply = reply;
    if (category !== undefined) entry.category = category;
    if (isActive !== undefined) entry.isActive = isActive;

    const updated = await repo.save(entry);
    return res.status(200).json(updated);
  }

  if (req.method === "DELETE") {
    await repo.remove(entry);
    return res.status(200).json({ message: "Deleted" });
  }

  return res.status(405).json({ error: "Method not allowed" });
}

export default requireAuth(handler);

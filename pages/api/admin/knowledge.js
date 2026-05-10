import { getDataSource } from "@/lib/db";
import { requireAuth } from "@/lib/middleware/auth";

async function handler(req, res) {
  const ds = await getDataSource();
  const repo = ds.getRepository("KnowledgeEntry");

  if (req.method === "GET") {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [entries, total] = await repo.findAndCount({
      order: { category: "ASC", createdAt: "DESC" },
      skip,
      take: limit,
    });
    return res.status(200).json({
      entries,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  }

  if (req.method === "POST") {
    const { keywords, reply, category } = req.body;

    if (!keywords || !reply) {
      return res.status(400).json({ error: "Keywords and reply are required" });
    }

    const entry = repo.create({
      keywords: Array.isArray(keywords) ? keywords : keywords.split(",").map((k) => k.trim()),
      reply,
      category: category || "general",
      isActive: true,
    });
    const saved = await repo.save(entry);
    return res.status(201).json(saved);
  }

  return res.status(405).json({ error: "Method not allowed" });
}

export default requireAuth(handler);

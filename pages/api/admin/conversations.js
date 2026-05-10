import { getDataSource } from "@/lib/db";
import { requireAuth } from "@/lib/middleware/auth";
import { ILike } from "typeorm";

async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ds = await getDataSource();
  const repo = ds.getRepository("Conversation");

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const search = (req.query.search || "").trim();

  // Build where clause for search
  let where = undefined;
  if (search) {
    where = [
      { userName: ILike(`%${search}%`) },
      { userEmail: ILike(`%${search}%`) },
      { userMobile: ILike(`%${search}%`) },
    ];
  }

  const [conversations, total] = await repo.findAndCount({
    where,
    order: { lastMessageAt: "DESC" },
    skip,
    take: limit,
  });

  return res.status(200).json({
    conversations,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}

export default requireAuth(handler);

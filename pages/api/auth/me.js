import { verifyToken } from "@/lib/middleware/auth";
import { getDataSource } from "@/lib/db";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const decoded = verifyToken(req);
  if (!decoded) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const ds = await getDataSource();
    const userRepo = ds.getRepository("User");
    const user = await userRepo.findOneBy({ id: decoded.userId });

    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    return res.status(200).json({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });
  } catch (error) {
    console.error("Auth check error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

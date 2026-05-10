import fs from "fs";
import path from "path";

export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const file = path.join(process.cwd(), "data", "bot-status.json");
    const data = JSON.parse(fs.readFileSync(file, "utf-8"));
    return res.status(200).json({ enabled: data.enabled !== false });
  } catch {
    return res.status(200).json({ enabled: true });
  }
}

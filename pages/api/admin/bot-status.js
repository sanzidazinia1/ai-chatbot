import { requireAuth } from "@/lib/middleware/auth";
import fs from "fs";
import path from "path";

const STATUS_FILE = path.join(process.cwd(), "data", "bot-status.json");

function readStatus() {
  try {
    const data = JSON.parse(fs.readFileSync(STATUS_FILE, "utf-8"));
    return data.enabled !== false; // default true
  } catch {
    return true;
  }
}

function writeStatus(enabled) {
  const dir = path.dirname(STATUS_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(STATUS_FILE, JSON.stringify({ enabled }, null, 2));
}

async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({ enabled: readStatus() });
  }

  if (req.method === "PUT") {
    const { enabled } = req.body;
    if (typeof enabled !== "boolean") {
      return res.status(400).json({ error: "enabled must be a boolean" });
    }
    writeStatus(enabled);
    return res.status(200).json({ enabled });
  }

  return res.status(405).json({ error: "Method not allowed" });
}

export default requireAuth(handler);

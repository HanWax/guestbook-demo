import express from "express";
import cors from "cors";
import { prisma } from "./db";
import { NewMessage } from "./validation";

const app = express();

app.use(express.json());
// Only allow our frontend to call this API.
app.use(cors({ origin: process.env.CORS_ORIGIN ?? "*" }));

// READ — GET /api/messages
app.get("/api/messages", async (_req, res) => {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json(messages);
});

// CREATE — POST /api/messages
app.post("/api/messages", async (req, res) => {
  const parsed = NewMessage.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid message" });
    return;
  }
  const saved = await prisma.message.create({ data: parsed.data });
  res.status(201).json(saved);
});

// Health check — platforms ping this to know the service is alive.
app.get("/health", (_req, res) => res.json({ ok: true }));

// Platforms inject PORT; fall back to 3001 for local dev.
const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`API listening on port ${port}`));

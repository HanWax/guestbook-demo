import express from "express";
import cors from "cors";
import { z } from "zod";
import { prisma } from "./db";

const app = express();

app.use(express.json());
// Only allow our frontend to call this API.
app.use(cors({ origin: process.env.CORS_ORIGIN ?? "*" }));

// Validate incoming data has the right shape before we save anything.
const NewMessage = z.object({
  author: z.string().min(1).max(40),
  text: z.string().min(1).max(280),
});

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

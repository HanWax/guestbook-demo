// This is the browser <-> server boundary from section 1, made real.
// The frontend never touches the database; it makes HTTP requests to the API.

export type Message = {
  id: number;
  author: string;
  text: string;
  createdAt: string;
};

// VITE_API_URL is an environment variable, baked in at BUILD time.
// In production it points at the deployed API; locally it falls back to localhost.
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

// READ  ->  GET /api/messages
export async function listMessages(): Promise<Message[]> {
  const res = await fetch(`${API_URL}/api/messages`);
  if (!res.ok) throw new Error("Failed to load messages");
  return res.json();
}

// CREATE  ->  POST /api/messages
export async function createMessage(input: {
  author: string;
  text: string;
}): Promise<Message> {
  const res = await fetch(`${API_URL}/api/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to save message");
  return res.json();
}

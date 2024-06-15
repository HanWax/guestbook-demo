import { z } from "zod";

// The shape every incoming "new message" request must match.
// Exported so it can be unit-tested without a database or a running server.
export const NewMessage = z.object({
  author: z.string().min(1).max(40),
  text: z.string().min(1).max(280),
});

export type NewMessageInput = z.infer<typeof NewMessage>;

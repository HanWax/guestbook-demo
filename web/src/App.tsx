import { useEffect, useState } from "react";
import { listMessages, createMessage, type Message } from "./api";

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // On load, READ the messages from the API (they now live in a database).
  useEffect(() => {
    listMessages()
      .then(setMessages)
      .catch(() => setError("Could not reach the API"))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    try {
      // CREATE: the message is saved on the server, then shown.
      const saved = await createMessage({ author: "You", text });
      setMessages([saved, ...messages]);
      setDraft("");
      setError(null);
    } catch {
      setError("Could not save message");
    }
  }

  return (
    <main className="card">
      <h1>
        Visitor Book <span className="badge">{messages.length}</span>
      </h1>
      <p className="subtitle">
        Now backed by a real API and database — refresh and your message stays.
      </p>

      <form className="entry-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your message"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          autoComplete="off"
        />
        <button type="submit">Sign</button>
      </form>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="subtitle">Loading…</p>
      ) : (
        <ul className="messages">
          {messages.map((m) => (
            <li className="message" key={m.id}>
              <strong>{m.author}</strong> — {m.text}
            </li>
          ))}
        </ul>
      )}

      <p className="footer-count">{messages.length} messages so far</p>
    </main>
  );
}

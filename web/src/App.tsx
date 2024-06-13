import { useState } from "react";

// TypeScript: we describe the shape of our data once.
// Now the editor flags mistakes (e.g. typing msg.txt) before we ever run it.
type Message = {
  id: number;
  author: string;
  text: string;
};

export default function App() {
  // State lives in one place. React re-renders the view when it changes.
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, author: "Ada", text: "Hello from 1843!" },
    { id: 2, author: "Alan", text: "Can machines think?" },
  ]);
  const [draft, setDraft] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages([{ id: Date.now(), author: "You", text }, ...messages]);
    setDraft("");
  }

  // No querySelector. No manual DOM updates. No two-counter syncing.
  // The UI is just a function of state: change state -> the whole view updates.
  return (
    <main className="card">
      <h1>
        Guestbook <span className="badge">{messages.length}</span>
      </h1>
      <p className="subtitle">Leave a message below.</p>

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

      <ul className="messages">
        {messages.map((msg) => (
          <li className="message" key={msg.id}>
            <strong>{msg.author}</strong> — {msg.text}
          </li>
        ))}
      </ul>

      <p className="footer-count">{messages.length} messages so far</p>
    </main>
  );
}

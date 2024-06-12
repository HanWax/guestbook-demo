// Stage 3: JavaScript adds behaviour. The page can now respond to the user.

// Our "state" is just a variable held in memory. It vanishes on refresh.
let messages = [
  { author: "Ada", text: "Hello from 1843!" },
  { author: "Alan", text: "Can machines think?" },
];

const form = document.getElementById("entry-form");
const input = document.getElementById("message-input");
const list = document.getElementById("messages");
const countTop = document.getElementById("count-top");
const countBottom = document.getElementById("count-bottom");

// We have to manually rebuild the DOM every time the data changes...
function render() {
  list.innerHTML = "";
  for (const msg of messages) {
    const li = document.createElement("li");
    li.className = "message";
    li.innerHTML = `<strong>${msg.author}</strong> — ${msg.text}`;
    list.appendChild(li);
  }

  // ...and remember to update BOTH counters by hand.
  // Comment out the second line, add a message, and watch them drift.
  // THIS is the pain React removes.
  countTop.textContent = messages.length;
  countBottom.textContent = messages.length;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  messages.unshift({ author: "You", text });
  input.value = "";
  render();
});

render();

const quotes = [
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "Keep your face always toward the sunshine — and shadows will fall behind you.", author: "Walt Whitman" },
  { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
  { text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { text: "Whatever you are, be a good one.", author: "Abraham Lincoln" },
  { text: "Nothing is impossible. The word itself says 'I'm possible!'", author: "Audrey Hepburn" },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi" },
  { text: "You are enough just as you are.", author: "Meghan Markle" },
  { text: "The sun himself is weak when he first rises, and gathers strength and courage as the day gets on.", author: "Charles Dickens" },
  { text: "Little by little, one travels far.", author: "J.R.R. Tolkien" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newBtn = document.getElementById("new-quote");
const copyBtn = document.getElementById("copy-quote");
const toastEl = document.getElementById("toast");

let lastIndex = -1;

function pickQuote() {
  if (quotes.length <= 1) return quotes[0];
  let i = Math.floor(Math.random() * quotes.length);
  while (i === lastIndex) i = Math.floor(Math.random() * quotes.length);
  lastIndex = i;
  return quotes[i];
}

function showQuote() {
  const { text, author } = pickQuote();
  quoteEl.classList.add("fade");
  setTimeout(() => {
    quoteEl.textContent = `\u201C${text}\u201D`;
    authorEl.textContent = `— ${author}`;
    quoteEl.classList.remove("fade");
  }, 200);
}

function flashToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 1600);
}

async function copyCurrent() {
  const text = `${quoteEl.textContent} ${authorEl.textContent}`.trim();
  try {
    await navigator.clipboard.writeText(text);
    flashToast("Copied to clipboard");
  } catch {
    flashToast("Couldn't copy — try selecting manually");
  }
}

newBtn.addEventListener("click", showQuote);
copyBtn.addEventListener("click", copyCurrent);
document.addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") {
    if (document.activeElement === document.body) {
      e.preventDefault();
      showQuote();
    }
  }
});

showQuote();

const quotes = [
  "The only way to do great work is to love what you do. – Steve Jobs",
  "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt",
  "Strive not to be a success, but rather to be of value. – Albert Einstein",
  "The best time to plant a tree was 20 years ago. The second best time is now. – Chinese Proverb",
  "The mind is everything. What you think you become. – Buddha",
  "It is during our darkest moments that we must focus to see the light. – Aristotle Onassis",
  "Do not wait to strike till the iron is hot; but make it hot by striking. – William Butler Yeats",
  "Whether you think you can or you think you can’t, you’re right. – Henry Ford",
  "I have not failed. I’ve just found 10,000 ways that won’t work. – Thomas Edison",
  "The journey of a thousand miles begins with one step. – Lao Tzu"
];

const quoteText = document.getElementById("quote-text");
const newQuoteBtn = document.getElementById("new-quote-btn");
const historyList = document.getElementById("quote-history");

const recentQuotes = []; // store last few quotes

function renderHistory() {
  historyList.innerHTML = "";
  recentQuotes.forEach((q) => {
    const li = document.createElement("li");
    li.textContent = q;
    historyList.appendChild(li);
  });
}

function showRandomQuote() {
  newQuoteBtn.disabled = true;
  quoteText.classList.add("fade-out");

  setTimeout(() => {
    const index = Math.floor(Math.random() * quotes.length);
    const selected = quotes[index];

    // add previous quote to history
    recentQuotes.unshift(selected);
    if (recentQuotes.length > 3) {
      recentQuotes.pop();
    }

    quoteText.textContent = selected;
    renderHistory();

    quoteText.classList.remove("fade-out");
    newQuoteBtn.disabled = false;
  }, 300); // match CSS transition
}

newQuoteBtn.addEventListener("click", showRandomQuote);

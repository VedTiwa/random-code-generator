const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const categoryBox = document.getElementById("categoryBox");
const teddyMessage = document.getElementById("teddyMessage");
const categoryList = document.getElementById("categoryList");

const quotes = {
  romantic: [
    "You are the love that came without warning.",
    "I fell for you unexpectedly, but now I'll never let you go.",
  ],
  inspirational: [
    "Believe in yourself and all that you are.",
    "Push yourself, because no one else is going to do it for you."
  ],
  heartbreak: [
    "Sometimes the one who broke you is the only one who can fix you.",
    "It hurts because it mattered."
  ],
  friendship: [
    "True friends are never apart, maybe in distance but never in heart.",
    "Friendship is the only cement that will ever hold the world together."
  ],
  motivational: [
    "Don’t stop when you’re tired. Stop when you’re done.",
    "Success is not for the lazy."
  ],
  life: [
    "Life is what happens when you’re busy making other plans.",
    "Difficult roads often lead to beautiful destinations."
  ],
  funny: [
    "I’m on a seafood diet. I see food and I eat it.",
    "Why don’t scientists trust atoms? Because they make up everything!"
  ],
  philosophical: [
    "The unexamined life is not worth living. – Socrates",
    "I think therefore I am. – Descartes"
  ],
  attitude: [
    "Confidence is not ‘they will like me’. Confidence is ‘I’ll be fine if they don’t’.",
    "My attitude is a result of your actions, so if you don’t like it, blame yourself."
  ]
};

nextBtn.addEventListener("click", () => {
  categoryBox.style.display = "block";
  nextBtn.style.display = "none";
  backBtn.style.display = "none";
  teddyMessage.innerText = "Tell me which type do you need?";
});

categoryList.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    const selectedCategory = e.target.getAttribute("data-category");
    const categoryQuotes = quotes[selectedCategory];
    const randomQuote = categoryQuotes[Math.floor(Math.random() * categoryQuotes.length)];
    teddyMessage.innerText = randomQuote;
    categoryBox.style.display = "none";
    backBtn.style.display = "inline-block";
  }
});

backBtn.addEventListener("click", () => {
  teddyMessage.innerText = "Tell me which type do you need?";
  categoryBox.style.display = "block";
  backBtn.style.display = "none";
});

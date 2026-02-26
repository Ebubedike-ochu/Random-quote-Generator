import getRandomQuote from "./getRandomQuote.js";

const app = document.getElementById("app");

export function showHome() {
  app.innerHTML = `<h1>Welcome Home</h1> 
   <img  src="./assets/ebube.jpg" style="width:200px; border-radius: 5rem;"> `;
  
}

export function showAbout() {
  app.innerHTML = "<h1>About This App</h1><p>This is a simple random quote generator.</p>";
}

export function showQuotes() {
  app.innerHTML = `
    <h2 id="quote">Click for quote</h2>
    <p id="author"></p>
    <button id="btn">New Quote</button>
  `;

  document.getElementById("btn").addEventListener("click", () => {
    const randomQuote = getRandomQuote();
    document.getElementById("quote").textContent = `"${randomQuote.text}" - ${randomQuote.author}`;
  });
}
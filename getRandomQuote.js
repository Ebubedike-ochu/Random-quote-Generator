import quotes from "./quotes.js"

export default function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
return quotes[randomIndex];
}
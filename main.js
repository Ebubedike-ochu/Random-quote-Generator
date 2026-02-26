import { showHome, showAbout, showQuotes } from "./views.js";

document.getElementById("homeBtn").addEventListener("click", showHome);
document.getElementById("aboutBtn").addEventListener("click", showAbout);
document.getElementById("quotesBtn").addEventListener("click", showQuotes);
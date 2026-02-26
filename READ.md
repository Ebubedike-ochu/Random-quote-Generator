Random Quote Generator
A simple Single Page Application (SPA) built with vanilla JavaScript and ES Modules.

Project Structure:
getRandomQuotes.js
index.html
main.js
package.json
quotes.js
styles.css
views.js

Modules
main.js Entry point of the app. Connects the navigation buttons to their corresponding view functions.

views.js Handles rendering of each page — Home, About, and Quotes — by injecting HTML into the #app div.

getRandomQuote.js Contains the logic for picking a random quote from the quotes array.

quotes.js Stores the array of quote objects, each with a text and author property.


How It Works
The HTML has a #app div where all views are rendered
Clicking a nav button calls the matching view function
The view function replaces the content of #app with new HTML
On the Quotes page, clicking "New Quote" fetches a random quote and displays it

How to Run
npx serve .
Then open your browser at http://localhost:3000.

Technologies
HTML
CSS
JavaScript (ES Modules)
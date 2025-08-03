const authors = document.querySelector(".author");

const quotes = document.querySelector(".quote");

const date = new Date;
const todaysDate = date.toLocaleDateString();

const storedQuote = JSON.parse(localStorage.getItem("dailyQuote"));

if (storedQuote && storedQuote.date == todaysDate){ // verifica se o storedQuote não é null e se a data do storedQuote corresponde à data de hoje
    display(storedQuote.quote, storedQuote.author)
} else {
    fetch('https://dummyjson.com/quotes/random')
        .then(res => res.json())
        .then(data => {
            const newQuote = {
                quote: data.quote,
                author: data.author,
                date: todaysDate
            };
            localStorage.setItem("dailyQuote", JSON.stringify(newQuote));
            display(newQuote.quote, newQuote.author)
        })
        .catch(err => {
            console.error("Error fetching quote:", err);
            quotes.textContent = "Could not fetch a quote today.";
            authors.textContent = "Error retrieving author";
        });
}

function display(quote, author){
    
    quotes.textContent = `"${quote}"`;
    authors.textContent = author && author.trim() !== "" ? `- ${author}` : "- Anonymous";
}
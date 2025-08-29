function generate() {
  let quotes = {
    "- Bob Marley":
      "“Better to die fighting for freedom then be a prisoner all the days of your life.”",
    "- Toni Morrison":
      "“Freeing yourself was one thing, claiming ownership of that freed self was another.”",
    "- David Foster":
      "“The truth will set you free. But not until it is finished with you.”",
  };

  let authors = Object.keys(quotes);
  let author = authors[Math.floor(Math.random() * authors.length)];
  let quote = quotes[author];
  console.log(quote);

  document.getElementById("quote").textContent = quote;
  document.getElementById("author").textContent = author;
}

const apiKey = "4fbd6c53";

async function searchMovie() {
  const name = document.getElementById("movieInput").value.trim();

  if (!name) return alert("Enter movie name");

  const res = await fetch(`https://www.omdbapi.com/?s=${name}&apikey=${apiKey}`);
  const data = await res.json();

  if (data.Response === "False") {
    document.getElementById("movieResult").innerHTML = data.Error;
    return;
  }

  displayMovies(data.Search);
}

function displayMovies(movies) {
  let html = "";

  movies.forEach(m => {
    html += `
      <div class="movie-card">
        <h3>${m.Title}</h3>
        <img src="${m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/200"}">
        <p>${m.Year}</p>
        <button onclick="addToFav('${m.imdbID}')">Favorite</button>
      </div>
    `;
  });

  document.getElementById("movieResult").innerHTML = html;
}

async function addToFav(id) {
  const user = localStorage.getItem("currentUser");
  if (!user) return alert("Login required");

  const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${apiKey}`);
  const movie = await res.json();

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (!users[user]) return;

  if (!users[user].favorites) users[user].favorites = [];

  const exists = users[user].favorites.find(m => m.imdbID === movie.imdbID);

  if (exists) return alert("Already in favorites");

  users[user].favorites.push(movie);

  localStorage.setItem("users", JSON.stringify(users));

  loadFavorites();
}

function loadFavorites() {
  const user = localStorage.getItem("currentUser");
  if (!user) return;

  let users = JSON.parse(localStorage.getItem("users")) || {};
  let favs = users[user]?.favorites || [];

  let html = "";

  favs.forEach((m, i) => {
    html += `
      <div class="movie-card">
        <h4>${m.Title}</h4>
        <img src="${m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/200"}">
        <button onclick="removeFav(${i})">Remove</button>
      </div>
    `;
  });

  document.getElementById("favorites").innerHTML = html;
}

function removeFav(i) {
  const user = localStorage.getItem("currentUser");

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (!users[user] || !users[user].favorites) return;

  users[user].favorites.splice(i, 1);

  localStorage.setItem("users", JSON.stringify(users));

  loadFavorites();
}

function scrollToFav() {
  document.getElementById("favSection").scrollIntoView({
    behavior: "smooth"
  });
}

window.addEventListener("load", loadFavorites);
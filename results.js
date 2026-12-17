import { isFavorite, toggleFavorite } from "./favorites.js";

import { showSkeletons } from "./cardFunctions.js";

const API_KEY = "9651a27bcfa361066765e3b258cb3609";

const resultsGrid = document.querySelector("#resultsGrid");
const searchBtn = document.querySelector(".searchbtn");
const searchInput = document.querySelector(".searchInput");

document.getElementById("backBtn").addEventListener("click", () => {
  history.back();
});

document.getElementById("forwardBtn").addEventListener("click", () => {
  history.forward();
});

searchInput.addEventListener("input", () => {
  searchInput.setCustomValidity("");
});

function goToResults() {
  const query = searchInput.value.trim();

  if (!query) {
    searchInput.setCustomValidity("Please enter a movie name");
    searchInput.reportValidity();
    return;
  }

  window.location.href = `results.html?query=${encodeURIComponent(query)}`;
}

searchBtn.addEventListener("click", goToResults);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    goToResults();
  }
});

const params = new URLSearchParams(window.location.search);

const query = params.get("query");

document.querySelector("#searchQuery").textContent = query;

async function searchMovies() {
  if (!query) return;
  const spinner = document.querySelector(".loader-spinner");

  if (spinner) {
    spinner.style.display = "block";
  }
  showSkeletons(resultsGrid, 20);

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
    );
    const data = await response.json();

    displayResults(data.results);

    if (data.results.length === 0) {
      resultsGrid.innerHTML = `
                <h1 class="no-results">
                    No results found for "${query}"
                </h1>
            `;
      return;
    }
  } catch (error) {
    console.error("Error searching ", error);
    resultsGrid.innerHTML = `
            <h1 class="no-results">
                Something went wrong while searching.
            </h1>
        `;
  }
  finally {
    if (spinner) {
      spinner.style.display = "none";
    }
  }
}

function createMovieCard(item) {
  const card = document.createElement("div");
  card.className = "movie-card";

  const title = item.title || item.name;
  const date = item.release_date || item.first_air_date;
  const year = date ? date.slice(0, 4) : "N/A";
  const type = item.media_type === "tv" ? "TV" : "Movie";

  const poster = item.poster_path
    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
    : "../assets/film (2).png";

  const rating =
    item.vote_average != null ? item.vote_average.toFixed(1) : "N/A";

  card.innerHTML = `

        <img
            class="movie-poster"
            src="${poster}"
        >

        <button
            class="favorite-btn"
            aria-label="Add to favorites"
        >
            ♡
        </button>

        <div class="movie-info">

            <div class="movie-meta">

                <div class="movie-name">

                    <h3>${title}</h3>

                    <span>${year}</span>

                </div>

                <div class="movie-stats">

                    <span class="rating">
                        ★ ${rating}
                    </span>

                    <span class="type">
                        ${type}
                    </span>

                </div>

            </div>

            <button class="details-btn">

                View Details

                <span>→</span>

            </button>

        </div>

    `;

  const favorite = card.querySelector(".favorite-btn");

  if (isFavorite(item.id, item.media_type)) {
    favorite.textContent = "❤︎";
    favorite.classList.add("active");
  }

  favorite.addEventListener("click", (event) => {
    event.stopPropagation();

    toggleFavorite(item, item.media_type);

    if (isFavorite(item.id, item.media_type)) {
  favorite.textContent = "❤︎";
  favorite.classList.add("active");
} else {
  favorite.textContent = "♡";
  favorite.classList.remove("active");
}
  });

  const details = card.querySelector(".details-btn");

  details.addEventListener("click", () => {
    window.location.href = `search.html?id=${item.id}&type=${item.media_type}`;
  });
  card.addEventListener("click", () => {
    window.location.href = `search.html?id=${item.id}&type=${item.media_type}`;
  });
  return card;
}

function displayResults(results) {
  resultsGrid.innerHTML = "";

  results.forEach((item) => {
    if (item.media_type !== "movie" && item.media_type !== "tv") {
      return;
    }

    const card = createMovieCard(item);
    resultsGrid.appendChild(card);
  });
}
showSkeletons(resultsGrid, 12);
searchMovies();


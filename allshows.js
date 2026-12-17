import {
  getAllMovies,
  createMovieCard,
  showSkeletons,
} from "./cardFunctions.js";

const API_KEY = "9651a27bcfa361066765e3b258cb3609";

const allShows = document.querySelector("#allMovies");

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
    searchInput.setCustomValidity("Please enter a show name");

    searchInput.reportValidity();

    return;
  }

  window.location.href = `allshows.html?query=${encodeURIComponent(query)}`;
}

searchBtn.addEventListener("click", goToResults);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    goToResults();
  }
});

const params = new URLSearchParams(window.location.search);

const query = params.get("query");

async function searchShows() {
  if (!query) return;

  const spinner = document.querySelector(".loader-spinner");

  if (spinner) {
    spinner.style.display = "block";
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/tv?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
    );

    const data = await response.json();

    if (!data.results.length) {
      allShows.innerHTML = `

                <h1 class="no-results">

                    No results found for "${query}"

                </h1>

            `;

      return;
    }

    allShows.innerHTML = "";

    data.results.forEach((item) => {
      allShows.appendChild(createMovieCard(item, "tv"));
    });
  } catch (error) {
    console.error("Error searching:", error);
  } finally {
    if (spinner) {
      spinner.style.display = "none";
    }
  }
}

if (query) {
  showSkeletons(allShows, 20);
  searchShows();
} else {
  showSkeletons(allShows, 20);
  getAllMovies(
    `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}`,

    allShows,

    "tv",
  );
}

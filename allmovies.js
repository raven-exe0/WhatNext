import {  getAllMovies,  createMovieCard,  showSkeletons} from "./cardFunctions.js";

const API_KEY = "9651a27bcfa361066765e3b258cb3609";

const allMovies = document.querySelector("#allMovies");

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

  window.location.href = `allmovies.html?query=${encodeURIComponent(query)}`;
}

searchBtn.addEventListener("click", goToResults);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    goToResults();
  }
});

const params = new URLSearchParams(window.location.search);

const query = params.get("query");

async function searchMovies() {
  if (!query) return;

  const spinner = document.querySelector(".loader-spinner");

  if (spinner) {
    spinner.style.display = "block";
  }
  showSkeletons(allMovies, 20);

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
    );

    const data = await response.json();

    if (!data.results.length) {
      allMovies.innerHTML = `

                <h1 class="no-results">

                    No results found for "${query}"

                </h1>

            `;

      return;
    }

    allMovies.innerHTML = "";

    data.results.forEach((item) => {
      allMovies.appendChild(createMovieCard(item, "movie"));
    });
  } catch (error) {
    console.error("Error searching:", error);

    allMovies.innerHTML = `
            <h1 class="no-results">
                Something went wrong while searching.
            </h1>
        `;
  } finally {
    if (spinner) {
      spinner.style.display = "none";
    }
  }
}

if (query) {
  searchMovies();
} else {
  getAllMovies(
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`,

    allMovies,

    "movie",
  );
}

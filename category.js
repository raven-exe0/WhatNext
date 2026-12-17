import {  getAllMovies,  createMovieCard,  showSkeletons} from "./cardFunctions.js";

document.getElementById("backBtn").addEventListener("click", () => {
  history.back();
});

document.getElementById("forwardBtn").addEventListener("click", () => {
  history.forward();
});

const API_KEY = "9651a27bcfa361066765e3b258cb3609";

const params = new URLSearchParams(window.location.search);

const type = params.get("type");
const query = params.get("query");

const categoryTitle = document.querySelector("#categoryTitle");

const categoryDescription = document.querySelector("#categoryDescription");

const allMovies = document.querySelector("#allMovies");

const searchBtn = document.querySelector(".searchbtn");

const searchInput = document.querySelector(".searchInput");

const categories = {
  crime: {
    title: " Crime :",
    description: "Dark stories, dangerous secrets",
  },

  comedy: {
    title: " Comedy :",
    description: "Laughs, chaos, and good times",
  },

  horror: {
    title: " Horror :",
    description: "Nightmares brought to the screen",
  },

  romance: {
    title: " Romance :",
    description: "Love stories worth getting lost in",
  },

  fantasy: {
    title: " Fantasy :",
    description: "Step into worlds beyond imagination",
  },

  action: {
    title: " Action & War :",
    description: "Battles, heroes, and unforgettable moments",
  },

  thriller: {
    title: " Thriller :",
    description: "Unexpected twists are waiting for you",
  },

  mystery: {
    title: " Mystery :",
    description: "Secrets and mysteries are waiting to be solved",
  },

  adventure: {
    title: " Adventure :",
    description: "Explore worlds and enjoy unforgettable adventures",
  },

  anime: {
    title: " Anime :",
    description: "Explore Japanese animated movies and shows",
  },

  kdrama: {
    title: " K-Drama :",
    description: "Korean stories you'll want to binge, 즐겨보세요!",
  },

  cdrama: {
    title: " C-Drama :",
    description: "Chinese stories, endless adventures, 尽情享受!",
  },

  jdrama: {
    title: " J-Drama :",
    description: "Japanese stories full of heart, 楽しんで!",
  },

  documentary: {
    title: " Documentary :",
    description: "Real stories, real worlds, real people",
  },

  science: {
    title: " Science Fiction :",
    description: "Beyond reality, into the unknown",
  },

  animation: {
    title: " Cartoon :",
    description: "Enjoy animated movies and shows for all kinds of audiences",
  },

  arabic: {
    title: " Arabic :",
    description: "اكتشف عالم الأفلام والمسلسلات العربية",
  },

  spanish: {
    title: " Spanish :",
    description: "Descubre el mundo español de las películas y series",
  },

  french: {
    title: " French :",
    description: "Découvrez le monde français du cinéma et des séries",
  },

  turkish: {
    title: " Turkish :",
    description: "Türk sineması ve dizilerinin dünyasını keşfedin",
  },

  hindi: {
    title: " Indian :",
    description: "भारतीय फिल्मों और टीवी शो की दुनिया खोजें",
  },

  italian: {
    title: " Italian :",
    description: "Scopri il mondo italiano di film e serie TV",
  },

  german: {
    title: " German :",
    description: "Entdecke die deutsche Welt der Filme und Serien",
  },

  russian: {
    title: " Russian :",
    description: "Откройте для себя мир русского кино и сериалов",
  },
};

const categoryFilters = {
  crime: {
    movie: "with_genres=80",
    tv: "with_genres=80",
  },

  comedy: {
    movie: "with_genres=35",
    tv: "with_genres=35",
  },

  horror: {
    movie: "with_genres=27",
    tv: "with_keywords=12377",
  },

  romance: {
    movie: "with_genres=10749",
    tv: "with_keywords=6054",
  },

  fantasy: {
    movie: "with_genres=14",
    tv: "with_genres=10765",
  },

  action: {
    movie: "with_genres=28",
    tv: "with_genres=10759",
  },

  thriller: {
    movie: "with_genres=53",
    tv: "with_keywords=9725",
  },

  mystery: {
    movie: "with_genres=9648",
    tv: "with_genres=9648",
  },

  adventure: {
    movie: "with_genres=12",
    tv: "with_genres=10759",
  },

  anime: {
    movie: "with_genres=16&with_original_language=ja",
    tv: "with_genres=16&with_original_language=ja",
  },

  kdrama: {
    movie: "with_genres=18&with_original_language=ko",
    tv: "with_genres=18&with_original_language=ko",
  },

  cdrama: {
    movie: "with_genres=18&with_original_language=zh",
    tv: "with_genres=18&with_original_language=zh",
  },

  jdrama: {
    movie: "with_genres=18&with_original_language=ja",
    tv: "with_genres=18&with_original_language=ja",
  },

  documentary: {
    movie: "with_genres=99",
    tv: "with_genres=99",
  },

  science: {
    movie: "with_genres=878",
    tv: "with_genres=10765",
  },

  animation: {
    movie: "with_genres=16",
    tv: "with_genres=16",
  },

  arabic: {
    movie: "with_original_language=ar",
    tv: "with_original_language=ar",
  },

  spanish: {
    movie: "with_original_language=es",
    tv: "with_original_language=es",
  },

  french: {
    movie: "with_original_language=fr",
    tv: "with_original_language=fr",
  },

  turkish: {
    movie: "with_original_language=tr",
    tv: "with_original_language=tr",
  },

  hindi: {
    movie: "with_original_language=hi",
    tv: "with_original_language=hi",
  },

  italian: {
    movie: "with_original_language=it",
    tv: "with_original_language=it",
  },

  german: {
    movie: "with_original_language=de",
    tv: "with_original_language=de",
  },

  russian: {
    movie: "with_original_language=ru",
    tv: "with_original_language=ru",
  },
};

const category = categories[type];

if (category && categoryTitle && categoryDescription) {
  categoryTitle.append(category.title);

  categoryDescription.textContent = category.description;
}

if (searchInput) {
  searchInput.value = query || "";

  searchInput.addEventListener("input", () => {
    searchInput.setCustomValidity("");
  });
}

function goToResults() {
  if (!searchInput) return;

  const search = searchInput.value.trim();

  if (!search) {
    searchInput.setCustomValidity("Please enter a movie/show name");

    searchInput.reportValidity();

    return;
  }
  window.location.href = `category.html?type=${type}&query=${encodeURIComponent(search)}`;
}

function show() {
  const spinner = document.querySelector(".loader-spinner");
  if (spinner) {
    spinner.style.display = "block";
  }
}

if (searchBtn) {
  searchBtn.addEventListener("click", goToResults);
}

if (searchInput) {
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      goToResults();
    }
  });
}

function showNoResults() {
  const categoryName = category?.title?.replace(":", "").trim() || type;

  allMovies.innerHTML = "";

  const message = document.createElement("h1");

  message.className = "no-results";

  message.textContent = `No results for "${query}" in ${categoryName} category`;

  allMovies.appendChild(message);
}

async function searchMovies() {
  if (!query || !allMovies) return;

  const spinner = document.querySelector(".loader-spinner");

  if (spinner) {
    spinner.style.display = "block";
  }
  showSkeletons(allMovies, 20);
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
    );

    const data = await response.json();

    let results = data.results.filter(
      (item) => item.media_type === "movie" || item.media_type === "tv",
    );

    const filter = categoryFilters[type];

    const categoryResults = [];

    for (const item of results) {
      const mediaType = item.media_type;

      const url =
        `https://api.themoviedb.org/3/${mediaType}/${item.id}` +
        `?api_key=${API_KEY}`;

      const response = await fetch(url);

      const details = await response.json();

      const categoryFilter = filter[mediaType];

      const genreMatch = categoryFilter.match(/with_genres=([^&]+)/);

      if (genreMatch) {
        const categoryGenres = genreMatch[1].split(",").map(Number);

        const itemGenres = details.genres?.map((genre) => genre.id) || [];

        const belongsToCategory = categoryGenres.some((id) =>
          itemGenres.includes(id),
        );

        if (belongsToCategory) {
          categoryResults.push(item);
        }
      } else if (categoryFilter.includes("with_original_language")) {
        const language = categoryFilter
          .split("with_original_language=")[1]
          .split("&")[0];

        if (details.original_language === language) {
          categoryResults.push(item);
        }
      } else if (categoryFilter.includes("with_keywords")) {
        const keywordResponse = await fetch(
          `https://api.themoviedb.org/3/${mediaType}/${item.id}/keywords?api_key=${API_KEY}`,
        );

        const keywordData = await keywordResponse.json();

        const keywords =
          mediaType === "movie" ? keywordData.keywords : keywordData.results;

        const keywordID = Number(
          categoryFilter.split("with_keywords=")[1].split("&")[0],
        );

        const belongsToCategory = keywords?.some(
          (keyword) => keyword.id === keywordID,
        );

        if (belongsToCategory) {
          categoryResults.push(item);
        }
      }
    }

    if (!categoryResults.length) {
      showNoResults();

      return;
    }

    allMovies.innerHTML = "";

    categoryResults.forEach((item) => {
      allMovies.appendChild(createMovieCard(item, item.media_type));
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

async function loadCategory() {
  if (!type || !categoryFilters[type]) return;

  if (!allMovies) return;

  const filter = categoryFilters[type];

  allMovies.innerHTML = "";

  const movieURL =
    `https://api.themoviedb.org/3/discover/movie` +
    `?api_key=${API_KEY}` +
    `&${filter.movie}` +
    `&sort_by=popularity.desc`;

  const tvURL =
    `https://api.themoviedb.org/3/discover/tv` +
    `?api_key=${API_KEY}` +
    `&${filter.tv}` +
    `&sort_by=popularity.desc`;

  try {
    await Promise.all([
      getAllMovies(movieURL, allMovies, "movie"),

      getAllMovies(tvURL, allMovies, "tv"),
    ]);
  } catch (error) {
    console.error("Error loading category:", error);
  }
}

if (query) {
  searchMovies();
} else if (type) {
  loadCategory();
}

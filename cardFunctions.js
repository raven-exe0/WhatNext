import { isFavorite, toggleFavorite } from "./favorites.js";

export function createMovieCard(item, mediaType = "movie") {
  const card = document.createElement("div");

  card.className = "movie-card";

  const title = item.title || item.name || "Unknown";

  const date = item.release_date || item.first_air_date;

  const year = date ? date.slice(0, 4) : "N/A";

  const poster = item.poster_path
    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
    : "../assets/film (2).png";

  const rating =
    item.vote_average != null ? item.vote_average.toFixed(1) : "N/A";

  const type = mediaType === "tv" ? "TV" : "Movie";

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

  const details = card.querySelector(".details-btn");

  const favorite = card.querySelector(".favorite-btn");

  if (isFavorite(item.id, mediaType)) {
    favorite.textContent = "❤︎";

    favorite.classList.add("active");
  }

  favorite.addEventListener("click", (event) => {
    event.stopPropagation();

    toggleFavorite(item, mediaType);

    if (isFavorite(item.id, mediaType)) {
      favorite.textContent = "❤︎";

      favorite.classList.add("active");
    } else {
      favorite.textContent = "♡";

      favorite.classList.remove("active");
    }
  });

  details.addEventListener("click", () => {
    window.location.href = `../search.html?id=${item.id}&type=${mediaType}`;
  });

  card.addEventListener("click", () => {
    window.location.href = `../search.html?id=${item.id}&type=${mediaType}`;
  });

  return card;
}

export function showSkeletons(container, count = 20) {
  container.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const skeleton = document.createElement("div");
    skeleton.className = "movie-card skeleton-card";

    skeleton.innerHTML = `
            <div class="skeleton-poster"></div>

            <div class="skeleton-info">

                <div class="skeleton-line title"></div>

                <div class="skeleton-line small"></div>

                <div class="skeleton-line"></div>

                <div class="skeleton-line short"></div>

            </div>
        `;

    container.appendChild(skeleton);
  }
}


export async function getMovies(url, container, mediaType = "movie") {
  if (!container) return;

  showSkeletons(container, 6);
  try {
    const response = await fetch(url);

    const data = await response.json();

    container.innerHTML = "";

    data.results.forEach((item) => {
      const card = createMovieCard(item, mediaType);

      container.appendChild(card);
    });
  } catch (error) {
    console.error("Failed to fetch:", error);
  }
}


export async function getAllMovies(url, container, mediaType = "movie") {
  if (!container) return;

  showSkeletons(container, 20);

  try {
    for (let page = 1; page <= 500; page++) {
      const response = await fetch(`${url}&page=${page}`);

      const data = await response.json();

      if (page === 1) {
        container.innerHTML = "";
      }

      data.results.forEach((item) => {
        container.appendChild(createMovieCard(item, mediaType));
      });

  

      if (page >= data.total_pages) {
        break;
      }
    }
  } catch (error) {
    console.error("Failed to fetch:", error);
  }
}

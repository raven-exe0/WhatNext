import { isFavorite, toggleFavorite } from "./favorites.js";
import { showSkeletons } from "./cardFunctions.js";
const API_KEY = "9651a27bcfa361066765e3b258cb3609";

const params = new URLSearchParams(window.location.search);

const actorId = params.get("id");

document.getElementById("backBtn").addEventListener("click", () => {
  history.back();
});

document.getElementById("forwardBtn").addEventListener("click", () => {
  history.forward();
});

async function getActor() {
  if (!actorId) {
    return;
  }

  const response = await fetch(
    `https://api.themoviedb.org/3/person/${actorId}?api_key=${API_KEY}`,
  );

  const actor = await response.json();

  document.getElementById("actorName").textContent = actor.name || "Unknown";
  const known = actor.also_known_as.slice(0, 2).join(" | ");
  document.getElementById("actorknown").textContent = known || "";
  document.getElementById("actorImage").src = actor.profile_path
    ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
    : "assets/film (2).png";

  document.getElementById("actorImage").alt = actor.name || "Actor";

  document.getElementById("actorBiography").textContent =
    actor.biography || "No biography available.";
  document.getElementById("actorBiography").style = "text-align:center"

  document.getElementById("actorBirthday").textContent =
    actor.birthday || "Unknown";

  document.getElementById("actorBirthplace").textContent =
    actor.place_of_birth || "Unknown";


  getActorCredits();
}

async function getActorCredits() {
  const moviesGrid = document.getElementById("moviesGrid");
  showSkeletons(moviesGrid, 20);
  const response = await fetch(
    `https://api.themoviedb.org/3/person/${actorId}/combined_credits?api_key=${API_KEY}`,
  );

  const data = await response.json();

  moviesGrid.innerHTML = "";

  data.cast.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    const title = item.title || item.name || "Unknown";

    const date = item.release_date || item.first_air_date;

    const year = date ? date.slice(0, 4) : "Unknown";

    const poster = item.poster_path
      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
      : "assets/film (2).png";

    const type = item.media_type === "movie" ? "Movie" : "TV Show";

    const character = item.character || "Unknown character";

    card.innerHTML = `

        <img 
            class="movie-poster" 
            src="${poster}" 
            alt="${title} poster"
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

                    <span class="type">
                        ${type}
                    </span>

                </div>

            </div>


            <p class="actor-character">
                as ${character}
            </p>


            <button class="details-btn">

                View Details

                <span>→</span>

            </button>

        </div>

    `;

    document.getElementById("moviesGrid").appendChild(card);

   
    const detailsBtn = card.querySelector(".details-btn");

    detailsBtn.addEventListener("click", () => {
      window.location.href = `search.html?id=${item.id}&type=${item.media_type}`;
    });

    const favorite = card.querySelector(".favorite-btn");

    if (isFavorite(item.id, item.media_type)) {
      favorite.textContent = "♥";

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
    card.addEventListener("click", () => {
      window.location.href = `../search.html?id=${item.id}&type=${mediaType}`;
    });
  });
}

getActor();

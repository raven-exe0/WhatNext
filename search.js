import { isFavorite , toggleFavorite } from "./favorites.js";

const API_KEY = "9651a27bcfa361066765e3b258cb3609";

const params = new URLSearchParams(window.location.search);

const movieId = params.get("id");
const movieType = params.get("type");

document.getElementById("backBtn").addEventListener("click", () => {
  history.back();
});

document.getElementById("forwardBtn").addEventListener("click", () => {
  history.forward();
});
window.addEventListener("scroll", () => {
  document.querySelector("#scroll").classList.toggle("hide", window.scrollY > 50);
});
const main = document.querySelector(".search-results");
function showSearchLoader() {
  const loader = document.getElementById("pageLoader");

  if (loader) {
    loader.style.display = "flex";
    main.classList.add("overflow");
  }
}

function hideSearchLoader() {
  const loader = document.getElementById("pageLoader");

  if (loader) {
    loader.style.display = "none";
    main.classList.remove("overflow");
  }
}
async function getMovie() {
  if (!movieId || !movieType) {
    console.error("Missing movie ID or type");

    return;
  }

  showSearchLoader();

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/${movieType}/${movieId}?api_key=${API_KEY}&append_to_response=videos`,
    );
    const movieData = await response.json();

  
    getVideo(movieData);
    getProviders(movieId, movieType);
    displayMovie(movieData);
    hideSearchLoader();
  } catch (error) {
    console.error("Error loading movie:", error);
    hideSearchLoader();
  }
}
async function getProviders(movieId, movieType) {
  const response = await fetch(
    `https://api.themoviedb.org/3/${movieType}/${movieId}/watch/providers?api_key=${API_KEY}`,
  );
  const data = await response.json();
  const container = document.querySelector(".watch-dropdown");
  container.innerHTML = "";

  const allProviders = {};

  for (const region in data.results) {
    const regionData = data.results[region];

    const providers = [
      ...(regionData.flatrate || []),
      ...(regionData.rent || []),
      ...(regionData.buy || []),
    ];

    providers.forEach((provider) => {
      allProviders[provider.provider_id] = {
        ...provider,
        link: regionData.link,
      };
    });
  }

  const providersList = Object.values(allProviders).slice(0, 3);

  if (providersList.length > 0) {

    providersList.forEach((provider) => {
      const providerr = document.createElement("div");
      providerr.classList.add("provider");
      const provImg = document.createElement("img");
      const provName = document.createElement("span");

      provImg.src = `https://image.tmdb.org/t/p/w92${provider.logo_path}`;

      provName.textContent = provider.provider_name;

      providerr.appendChild(provImg);
      providerr.appendChild(provName);

      container.appendChild(providerr);
    });

    const provBtn = document.createElement("button");

    provBtn.textContent = "Click for more info";
    provBtn.classList.add("provider-more");

    provBtn.onclick = () => {
      const tmdbUrl =
        movieType === "tv"
          ? `https://www.themoviedb.org/tv/${movieId}`
          : `https://www.themoviedb.org/movie/${movieId}`;

      window.open(tmdbUrl, "_blank");
    };

    container.appendChild(provBtn);

    return;
  }

  if (movieType === "tv") {
    try {
      const tvResponse = await fetch(
        `https://api.themoviedb.org/3/tv/${movieId}?api_key=${API_KEY}`,
      );

      const tvData = await tvResponse.json();

      const networks = tvData.networks || [];

      if (networks.length > 0) {
        networks.slice(0, 3).forEach((network) => {
          const providerr = document.createElement("div");

          providerr.classList.add("provider");

          const provName = document.createElement("span");

          provName.textContent = network.name;

          if (network.logo_path) {
            const provImg = document.createElement("img");

            provImg.src = `https://image.tmdb.org/t/p/w92${network.logo_path}`;

            providerr.appendChild(provImg);
          }

          providerr.appendChild(provName);

          container.appendChild(providerr);
        });

        const provBtn = document.createElement("button");

        provBtn.textContent = "Click for more info";
        provBtn.classList.add("provider-more");

        container.appendChild(provBtn);

        return;
      }
    } catch (error) {
      console.error("Failed to fetch networks:", error);
    }
  }

  const noProviders = document.createElement("p");

  noProviders.classList.add("no-providers");

  noProviders.textContent = "No providers available, check another platform.";

  container.appendChild(noProviders);
}

const fav = document.querySelector(".favbtn");

function updateFavoriteButton() {
  if (isFavorite(Number(movieId), movieType)) {
    fav.textContent = "❤️ Added";
    fav.classList.add("active");
  } else {
    fav.textContent = "+ Add to favorites";
    fav.classList.remove("active");
  }
}


let youtubePlayer;

function getVideo(movieData) {
  const backdropImage = document.getElementById("backdrop");
  const trailerContainer = document.getElementById("trailerVideo");
  const watchBtn = document.querySelector(".watchbtn");

  function updateWatchButton() {
    if (window.innerWidth <= 1024) {
      watchBtn.textContent = "▶ Watch Trailer";
      watchBtn.style = "background-color: #120000; box-shadow: 1px 1px 5px rgb(233, 10, 10), -1px -1px 5px rgb(225, 11, 11);";

      watchBtn.onclick = () => {
        if (trailer) {
          window.open(`https://www.youtube.com/watch?v=${trailer.key}`, "_blank");
        }
      };
    }
  }

  const backdrop = movieData.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movieData.backdrop_path}`
    : "assets/film (2).png";

  const videos = movieData.videos?.results || [];

  const trailer =
    videos.find(
      (video) =>
        video.type === "Trailer" &&
        video.site === "YouTube" &&
        video.official === true
    ) ||
    videos.find(
      (video) => video.type === "Trailer" && video.site === "YouTube"
    ) ||
    videos.find(
      (video) => video.type === "Teaser" && video.site === "YouTube"
    );

  updateWatchButton();

  if (window.innerWidth <= 1024) {
    if (youtubePlayer) {
      youtubePlayer.destroy();
      youtubePlayer = null;
    }

    backdropImage.style.display = "none";
    trailerContainer.innerHTML = "";
    trailerContainer.style.display = "none";

    return;
  }

  trailerContainer.style.display = "block";

  function showBackdrop() {
    if (youtubePlayer) {
      youtubePlayer.destroy();
      youtubePlayer = null;
    }

    trailerContainer.innerHTML = "";
    backdropImage.src = backdrop;
    backdropImage.style.display = "block";
  }

  if (!trailer) {
    showBackdrop();
    return;
  }

  backdropImage.style.display = "none";

  youtubePlayer = new YT.Player("trailerVideo", {
    videoId: trailer.key,

    playerVars: {
      autoplay: 1,
      controls: 0,
      disablekb: 1,
      fs: 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
    },

    events: {
      onReady: function (event) {
        event.target.playVideo();
      },

      onStateChange: function (event) {
        if (event.data === YT.PlayerState.PLAYING) {
          checkVideoEnd();
        }

        if (event.data === YT.PlayerState.ENDED) {
          event.target.seekTo(0);
          event.target.playVideo();
        }
      },

      onError: function () {
        showBackdrop();
      },
    },
  });
}
function checkVideoEnd() {
  if (!youtubePlayer) return;

  const currentTime = youtubePlayer.getCurrentTime();
  const duration = youtubePlayer.getDuration();

  if (duration > 0 && currentTime >= duration - 10) {
    youtubePlayer.seekTo(0);
    youtubePlayer.playVideo();

    return;
  }

  requestAnimationFrame(checkVideoEnd);
}

getMovie();

async function getCast() {
  if (!movieId || !movieType) return;

  const response = await fetch(
    `https://api.themoviedb.org/3/${movieType}/${movieId}/credits?api_key=${API_KEY}`,
  );

  const data = await response.json();
  const castRow = document.getElementById("castRow");
  if (!data.cast || data.cast.length === 0) {
    castRow.innerHTML = "<p class='no-cast'>No cast crew info available.</p>";
    return;
  }

  const actors = data.cast?.length
    ? data.cast.map((actor) => ({
        id: actor.id,
        name: actor.name,
        original_name: actor.original_name,
        profile_path: actor.profile_path,
        character: actor.character,
      }))
    : [];

  actors.forEach((actor) => {
    const row = document.querySelector(".cast-row");

    const card = document.createElement("div");
    card.classList.add("cast-card");

    const img = document.createElement("img");

    img.src = actor.profile_path
      ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
      : "assets/user.png";

    img.alt = actor.name;

    const info = document.createElement("div");
    info.classList.add("cast-info");

    const actorname = document.createElement("h3");
    actorname.textContent = actor.name;

    const original = document.createElement("p");
    original.textContent =
      actor.original_name !== actor.name ? actor.original_name : "";

    info.appendChild(actorname);
    info.appendChild(original);

    card.appendChild(img);
    card.appendChild(info);

    row.appendChild(card);
    card.addEventListener("click", () => {
      window.location.href = `actor.html?id=${actor.id}`;
    });
  });
}

getCast();

let galleryImages = [];
let currentImageIndex = 0;

async function getGallery() {
  const response = await fetch(
    `https://api.themoviedb.org/3/${movieType}/${movieId}/images?api_key=${API_KEY}`,
  );

  const data = await response.json();

  const galleryRow = document.getElementById("galleryRow");

  galleryRow.innerHTML = "";

  galleryImages = data.backdrops || [];

  if (galleryImages.length === 0) {
    galleryRow.innerHTML = "<p class='no-cast'>No gallery images available.</p>";
    return;
  }

  galleryImages = galleryImages.slice(0, 8);

  galleryImages.forEach((image, index) => {
    const img = document.createElement("img");

    img.classList.add("gallery-image");

    img.src = `https://image.tmdb.org/t/p/w780${image.file_path}`;

    img.alt = "Movie gallery image";

    galleryRow.appendChild(img);

    img.addEventListener("click", () => {
      currentImageIndex = index;

      openImageViewer();
    });
  });
}
getGallery();
const imageViewer = document.getElementById("imageViewer");
const next = document.getElementById("next");
const previous = document.getElementById("previous");

function openImageViewer() {
  viewerImage.src = `https://image.tmdb.org/t/p/original${galleryImages[currentImageIndex].file_path}`;

  imageViewer.classList.add("active");
}
next.addEventListener("click", (event) => {
  event.stopPropagation();

  currentImageIndex++;

  if (currentImageIndex >= galleryImages.length) {
    currentImageIndex = 0;
  }

  openImageViewer();
});

previous.addEventListener("click", (event) => {
  event.stopPropagation();

  currentImageIndex--;

  if (currentImageIndex < 0) {
    currentImageIndex = galleryImages.length - 1;
  }

  openImageViewer();
});
document.addEventListener("keydown", (event) => {
  if (!imageViewer.classList.contains("active")) {
    return;
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    event.stopPropagation();

    next.click();
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    event.stopPropagation();

    previous.click();
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeImageViewer();
  }
});
function closeImageViewer() {
  imageViewer.classList.remove("active");
  document.body.classList.remove("viewer-open");
}

imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) {
    closeImageViewer();
  }
});
function displayMovie(movieData) {
  const title =
    movieData.title ||
    movieData.name ||
    movieData.original_title ||
    movieData.original_name ||
    "Unavailable title";

  const rating =
    typeof movieData.vote_average === "number"
      ? movieData.vote_average.toFixed(1)
      : "N/A";

  const poster = movieData.poster_path
    ? `https://image.tmdb.org/t/p/w500${movieData.poster_path}`
    : "assets/film (2).png";

  const type = movieType === "tv" ? "Show" : "Movie";

  const date =
    movieData.release_date ||
    movieData.first_air_date ||
    movieData.last_air_date;

  const formattedDate = date
    ? new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date unavailable";

  const genres = movieData.genres?.length
    ? movieData.genres.map((genre) => genre.name).join(" | ")
    : "";
  


  const description = movieData.overview || "No description available.";

  const hook = movieData.tagline || "";

  let creator = "Unknown.";

  if (movieData.created_by?.length) {
    creator = movieData.created_by.map((person) => person.name).join(", ");
  } else {
    creator = "unavailable";
  }

  const languages = movieData.spoken_languages?.length
    ? movieData.spoken_languages
        .map((language) => language.english_name || language.name)
        .join(" , ")
    : movieData.original_language
      ? new Intl.DisplayNames(["en"], {
          type: "language",
        }).of(movieData.original_language)
      : "unavailable";

  const countries = movieData.origin_country?.length
    ? movieData.origin_country
        .map((code) =>
          new Intl.DisplayNames(["en"], {
            type: "region",
          }).of(code),
        )
        .join(", ")
    : movieData.production_countries?.length
      ? movieData.production_countries.map((country) => country.name).join(", ")
      : "unavailable";

  document.getElementById("movieTitle").textContent = title;

  document.getElementById("movieRating").textContent = rating;

  document.getElementById("movieRelease").textContent = formattedDate;

  document.getElementById("movieReleaseFull").textContent = formattedDate;

  document.getElementById("movieGenres").textContent = genres;

  document.getElementById("movieOverview").textContent = description;

  document.getElementById("movieDescription").textContent = `${hook}`;

  document.getElementById("movieDirector").textContent = creator;

  document.getElementById("movieLanguage").textContent =
    languages.toUpperCase();

  document.getElementById("movieCountry").textContent = countries;
  document.getElementById("movieposterh").textContent = `${type} Poster`;
  document.getElementById("movieposter").src = poster;

  updateFavoriteButton();

  fav.onclick = () => {
   toggleFavorite(movieData, movieType);
   updateFavoriteButton();
  };
}
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  navbar.classList.toggle("show");
});

document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target) && !menuToggle.contains(e.target)) {
    navbar.classList.remove("show");
  }
});
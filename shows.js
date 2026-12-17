import { getMovies } from "./cardFunctions.js";

const API_KEY = "9651a27bcfa361066765e3b258cb3609";

const trendingMovies = document.querySelector("#trendingMovies");

const newMovies = document.querySelector("#newMovies");

const popularMovies = document.querySelector("#popularMovies");

const allMovies = document.querySelector("#allMovies");

document.getElementById("backBtn").addEventListener("click", () => {
  history.back();
});

document.getElementById("forwardBtn").addEventListener("click", () => {
  history.forward();
});

if (trendingMovies) {
  getMovies(
    `https://api.themoviedb.org/3/trending/tv/week?api_key=${API_KEY}`,
    trendingMovies,
    "tv",
  );
}

if (newMovies) {
  getMovies(
    `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&first_air_date.gte=2026-08-17&first_air_date.lte=2026-09-17&sort_by=first_air_date.desc`,
    newMovies,
    "tv",
  );
}

if (popularMovies) {
  getMovies(
    `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}`,
    popularMovies,
    "tv",
  );
}

if (allMovies) {
  getMovies(
    `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}`,

    allMovies,

    "tv",
  );
}
document.querySelectorAll(".carousel").forEach((carousel) => {
  const row = carousel.querySelector(".movies-row");

  const left = carousel.querySelector(".arrow.left");

  const right = carousel.querySelector(".arrow.right");

  const seeAll = document.querySelector(".see-allfour");

  function scrollOneCard(direction) {
    const cards = row.querySelectorAll(".movie-card");

    if (!cards.length) return;

    const cardWidth = cards[0].offsetWidth;

    const gap = parseInt(getComputedStyle(row).gap) || 0;

    const amount = cardWidth + gap;

    row.scrollBy({
      left: direction * amount,

      behavior: "smooth",
    });

    if (direction === 1 && seeAll) {
      setTimeout(() => {
        if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 5) {
          seeAll.classList.add("signal");
        }
      }, 500);
    }

    if (direction === -1 && seeAll) {
      seeAll.classList.remove("signal");
    }
  }

  if (right) {
    right.addEventListener("click", () => {
      scrollOneCard(1);
    });
  }

  if (left) {
    left.addEventListener("click", () => {
      scrollOneCard(-1);
    });
  }
});

const seeallone = document.querySelector(".see-allone");

const seealltwo = document.querySelector(".see-alltwo");

const seeallthree = document.querySelector(".see-allthree");

const seeallfour = document.querySelector(".see-allfour");

if (seeallone) {
  seeallone.addEventListener("click", () => {
    window.location.href = "showsAll/trendingAll.html";
  });
}

if (seealltwo) {
  seealltwo.addEventListener("click", () => {
    window.location.href = "showsAll/newAll.html";
  });
}

if (seeallthree) {
  seeallthree.addEventListener("click", () => {
    window.location.href = "showsAll/popularAll.html";
  });
}

if (seeallfour) {
  seeallfour.addEventListener("click", () => {
    window.location.href = "showsAll/allshows.html";
  });
}

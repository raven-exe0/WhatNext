const API_KEY = "9651a27bcfa361066765e3b258cb3609";
const searchBtn = document.querySelector(".searchbtn");
const searchInput = document.querySelector(".searchInput");

searchInput.addEventListener("input", () => {
  searchInput.setCustomValidity("");
});

const bg = new Image();

const width = window.innerWidth;

if (width >= 601 && width <= 1024) {
  bg.src = "assets/tablethome.png";
} else if (width >= 341 && width <= 600) {
  bg.src = "assets/phonehome.png";
} else {
  bg.src = "assets/cinema.png";
}

function finishLoading() {
  document.body.classList.remove("loading");
  document.getElementById("preloader")?.remove();
}

bg.onload = finishLoading;
bg.onerror = finishLoading;

bg.onload = finishLoading;
bg.onerror = finishLoading;

async function goToResults() {
  const query = searchInput.value.trim();

  if (!query) {
    searchInput.setCustomValidity("Please enter a movie or TV show.");
    searchInput.reportValidity();
    return;
  }

  searchInput.setCustomValidity("");

  window.location.href = `results.html?query=${encodeURIComponent(query)}`;
}

searchBtn.addEventListener("click", goToResults);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    goToResults();
  }
});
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

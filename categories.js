const crime = document.querySelector("#Crime");
const comedy = document.querySelector("#Comedy");
const romance = document.querySelector("#Romance");
const horror = document.querySelector("#Horror");
const fantasy = document.querySelector("#Fantasy");
const action = document.querySelector("#Action");

const thriller = document.querySelector("#Thriller");
const mystery = document.querySelector("#Mystery");
const adventure = document.querySelector("#Adventure");
const anime = document.querySelector("#Anime");

const kdrama = document.querySelector("#Kdrama");
const cdrama = document.querySelector("#Cdrama");
const jdrama = document.querySelector("#Jdrama");

const documentary = document.querySelector("#Documentary");
const science = document.querySelector("#Science");
const animation = document.querySelector("#Animation");

const arabic = document.querySelector("#Arabic");
const spanish = document.querySelector("#Spanish");
const french = document.querySelector("#French");
const turkish = document.querySelector("#Turkish");
const hindi = document.querySelector("#Hindi");
const italian = document.querySelector("#italian");
const german = document.querySelector("#german");
const russian = document.querySelector("#russian");

document.getElementById("backBtn").addEventListener("click", () => {
  history.back();
});

document.getElementById("forwardBtn").addEventListener("click", () => {
  history.forward();
});

const API_KEY = "9651a27bcfa361066765e3b258cb3609";

async function addCategoryPosters(categoryId, filter) {
  const card = document.querySelector(`#${categoryId}`);

  if (!card) return;

  let movieURL;
  let tvURL;

  if (typeof filter === "string") {
    movieURL =
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}` +
      `&with_original_language=${filter}` +
      `&sort_by=popularity.desc`;

    tvURL =
      `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}` +
      `&with_original_language=${filter}` +
      `&sort_by=popularity.desc`;
  } else {
    movieURL =
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}` +
      `&with_genres=${filter}`;

    tvURL =
      `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}` +
      `&with_genres=${filter}`;
  }
  if (filter === "anime") {
    movieURL =
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}` +
      `&with_genres=16` +
      `&with_original_language=ja`;

    tvURL =
      `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}` +
      `&with_genres=16` +
      `&with_original_language=ja`;
  }

  const [movieResponse, tvResponse] = await Promise.all([
    fetch(movieURL),
    fetch(tvURL),
  ]);

  const movieData = await movieResponse.json();
  const tvData = await tvResponse.json();

  const results = [...movieData.results, ...tvData.results]
    .filter((item) => item.poster_path)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const posterContainer = document.createElement("div");

  posterContainer.className = "category-posters";

  results.forEach((item) => {
    const img = document.createElement("img");

    img.src = `https://image.tmdb.org/t/p/w500${item.poster_path}`;

    img.alt = "";

    posterContainer.appendChild(img);
  });

  card.prepend(posterContainer);
}
addCategoryPosters("Crime", 80);
addCategoryPosters("Comedy", 35);
addCategoryPosters("Horror", 27);
addCategoryPosters("Romance", 10749);
addCategoryPosters("Fantasy", 14);
addCategoryPosters("Action", 28);
addCategoryPosters("Kdrama", "ko");
addCategoryPosters("Cdrama", "zh");
addCategoryPosters("Jdrama", "ja");
addCategoryPosters("Documentary", 99);
addCategoryPosters("Science", 878);
addCategoryPosters("Thriller", 53);
addCategoryPosters("Mystery", 9648);
addCategoryPosters("Adventure", 12);
addCategoryPosters("Animation", 16);
addCategoryPosters("Arabic", "ar");
addCategoryPosters("Spanish", "es");
addCategoryPosters("French", "fr");
addCategoryPosters("Turkish", "tr");
addCategoryPosters("Hindi", "hi");
addCategoryPosters("italian", "it");
addCategoryPosters("german", "de");
addCategoryPosters("russian", "ru");
addCategoryPosters("Anime", "anime");

if (crime) {
  crime.addEventListener("click", () => {
    window.location.href = "category.html?type=crime";
  });
}

if (comedy) {
  comedy.addEventListener("click", () => {
    window.location.href = "category.html?type=comedy";
  });
}

if (romance) {
  romance.addEventListener("click", () => {
    window.location.href = "category.html?type=romance";
  });
}

if (horror) {
  horror.addEventListener("click", () => {
    window.location.href = "category.html?type=horror";
  });
}

if (fantasy) {
  fantasy.addEventListener("click", () => {
    window.location.href = "category.html?type=fantasy";
  });
}

if (action) {
  action.addEventListener("click", () => {
    window.location.href = "category.html?type=action";
  });
}

if (thriller) {
  thriller.addEventListener("click", () => {
    window.location.href = "category.html?type=thriller";
  });
}

if (mystery) {
  mystery.addEventListener("click", () => {
    window.location.href = "category.html?type=mystery";
  });
}

if (adventure) {
  adventure.addEventListener("click", () => {
    window.location.href = "category.html?type=adventure";
  });
}

if (anime) {
  anime.addEventListener("click", () => {
    window.location.href = "category.html?type=anime";
  });
}

if (kdrama) {
  kdrama.addEventListener("click", () => {
    window.location.href = "category.html?type=kdrama";
  });
}

if (cdrama) {
  cdrama.addEventListener("click", () => {
    window.location.href = "category.html?type=cdrama";
  });
}

if (jdrama) {
  jdrama.addEventListener("click", () => {
    window.location.href = "category.html?type=jdrama";
  });
}

if (documentary) {
  documentary.addEventListener("click", () => {
    window.location.href = "category.html?type=documentary";
  });
}

if (science) {
  science.addEventListener("click", () => {
    window.location.href = "category.html?type=science";
  });
}

if (animation) {
  animation.addEventListener("click", () => {
    window.location.href = "category.html?type=animation";
  });
}

if (arabic) {
  arabic.addEventListener("click", () => {
    window.location.href = "category.html?type=arabic";
  });
}

if (spanish) {
  spanish.addEventListener("click", () => {
    window.location.href = "category.html?type=spanish";
  });
}

if (french) {
  french.addEventListener("click", () => {
    window.location.href = "category.html?type=french";
  });
}

if (turkish) {
  turkish.addEventListener("click", () => {
    window.location.href = "category.html?type=turkish";
  });
}

if (hindi) {
  hindi.addEventListener("click", () => {
    window.location.href = "category.html?type=hindi";
  });
}

if (italian) {
  italian.addEventListener("click", () => {
    window.location.href = "category.html?type=italian";
  });
}

if (german) {
  german.addEventListener("click", () => {
    window.location.href = "category.html?type=german";
  });
}

if (russian) {
  russian.addEventListener("click", () => {
    window.location.href = "category.html?type=russian";
  });
}
const navbar = document.querySelector(".navbar");

if (navbar) {
    navbar.scrollLeft = sessionStorage.getItem("navbarScroll") || 0;

    navbar.addEventListener("scroll", () => {
        sessionStorage.setItem("navbarScroll", navbar.scrollLeft);
    });
}
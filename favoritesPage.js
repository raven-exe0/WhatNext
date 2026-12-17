import { getFavorites, deleteFavorite } from "./favorites.js";
import { createMovieCard } from "./cardFunctions.js";

const container = document.querySelector("#Movies");

document.getElementById("backBtn").addEventListener("click", () => {
  history.back();
});

document.getElementById("forwardBtn").addEventListener("click", () => {
  history.forward();
});

const favorites = getFavorites();

if (favorites.length === 0) {
  container.innerHTML = `

        <p class="no-results">
            You haven't added anything to your favorites yet.
        </p>

    `;
} else {
  document.getElementById("deletebtn").style.display="block"
  favorites.forEach((item) => {
    const card = createMovieCard(item, item.media_type);

    container.appendChild(card);
  });
}
document.getElementById("deletebtn").addEventListener("click", () => {
    document.querySelector('.overlay').style.display = "block";

    requestAnimationFrame(() => {
        document.querySelector('.delete-box').classList.add('show');
    });
});
document.getElementById("dltbtn").addEventListener("click", (event) => {

  deleteFavorite();
  document.querySelector('.overlay').style.display= "none"
  requestAnimationFrame(() => {
        document.querySelector('.delete-box').classList.remove('show');
        document.getElementById("deletebtn").style.display="none"
  });

});
document.getElementById("cancelbtn").addEventListener("click", (event) => {

  document.querySelector('.overlay').style.display= "none"
 
  requestAnimationFrame(() => {
        document.querySelector('.delete-box').classList.remove('show');
  });

});
document.querySelector('.overlay').addEventListener('click', (event) => {
  if (!document.querySelector('.delete-box').contains(event.target)) {
    document.querySelector('.overlay').style.display = "none";
    requestAnimationFrame(() => {
        document.querySelector('.delete-box').classList.remove('show');
  });
  }
});
const navbar = document.querySelector(".navbar");

if (navbar) {
    navbar.scrollLeft = sessionStorage.getItem("navbarScroll") || 0;

    navbar.addEventListener("scroll", () => {
        sessionStorage.setItem("navbarScroll", navbar.scrollLeft);
    });
}
const FAVORITES_KEY = "whatnextFavorites";

export function getFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
}

export function isFavorite(id, mediaType) {
  const favorites = getFavorites();

  return favorites.some(
    (favorite) => favorite.id === id && favorite.media_type === mediaType,
  );
}

export function toggleFavorite(item, mediaType) {
  const favorites = getFavorites();

  const index = favorites.findIndex(
    (favorite) => favorite.id === item.id && favorite.media_type === mediaType,
  );

  if (index !== -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push({
      id: item.id,

      title: item.title || item.name || "Unknown",

      poster_path: item.poster_path,

      vote_average: item.vote_average,

      release_date: item.release_date || item.first_air_date,

      media_type: mediaType,
    });
  }

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}
const container = document.querySelector("#Movies");

export function deleteFavorite() {
  const favorites = getFavorites();
  localStorage.clear(favorites);
  container.innerHTML = `

        <p class="no-results">
            You haven't added any movie to your favorites yet
        </p>

    `;
}

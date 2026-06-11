document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("favorites-grid");

  function renderFavorites() {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    grid.innerHTML = ""; 

    if (favs.length === 0) {
      grid.innerHTML = `<p style="color: #999; text-align: center; grid-column: 1/-1; font-size: 18px;">У вас поки немає улюблених товарів.</p>`;
      return;
    }

    favs.forEach((item) => {
      const cardHTML = `
        <div class="product-card">
          <span class="material-icons favorite-icon active">favorite</span>
          <img src="${item.img}" alt="" class="cards-images" />
          <div class="rating">
            <span class="star">★</span>
            <span class="star">★</span>
            <span class="star">★</span>
            <span class="star">★</span>
            <span class="star empty">★</span>
          </div>
          <h2 class="card-title">${item.title}</h2>
          <nav class="card-items">
            <p>${item.priceText}</p>
            <a href="#" class="buy-btn" 
               data-name="${item.title}" 
               data-price="${item.rawPrice}" 
               data-img="${item.img}">Купити</a>
          </nav>
        </div>
      `;
      grid.insertAdjacentHTML("beforeend", cardHTML);
    });
  }

  renderFavorites();

  document.addEventListener("click", function (event) {
    if (event.target.classList.contains("favorite-icon")) {
      setTimeout(() => {
        renderFavorites();
      }, 50);
    }
  });
});
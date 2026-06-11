function updateFavBadge() {
  const favs = JSON.parse(localStorage.getItem("favorites")) || [];
  const badge = document.getElementById("fav-badge");
  if (badge) {
    badge.innerText = favs.length;
    badge.style.display = favs.length > 0 ? "flex" : "none";
  }
}

function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cartItems")) || [];
  const totalQty = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const badge = document.getElementById("cart-badge");
  if (badge) {
    badge.innerText = totalQty;
    badge.style.display = totalQty > 0 ? "flex" : "none";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateFavBadge();
  updateCartBadge();

  const favs = JSON.parse(localStorage.getItem("favorites")) || [];
  document.querySelectorAll(".product-card").forEach((card) => {
    const titleEl = card.querySelector(".card-title");
    const iconEl = card.querySelector(".favorite-icon");

    if (titleEl && iconEl) {
      const title = titleEl.innerText;
      if (favs.some((item) => item.title === title)) {
        iconEl.classList.add("active");
      }
    }
  });
});

document.addEventListener("click", function (event) {
  if (event.target.classList.contains("buy-btn")) {
    event.preventDefault();
    const button = event.target;
    button.innerText = "У кошику";

    const productName = button.getAttribute("data-name");
    const productPrice = button.getAttribute("data-price");
    const productImg = button.getAttribute("data-img");

    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    const existingItem = cartItems.find((item) => item.name === productName);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cartItems.push({
        name: productName,
        price: productPrice,
        img: productImg,
        quantity: 1,
      });
    }

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    updateCartBadge();
  }

  if (event.target.classList.contains("favorite-icon")) {
    const icon = event.target;
    const card = icon.closest(".product-card");
    if (!card) return;

    const titleEl = card.querySelector(".card-title");
    const priceTextEl = card.querySelector(".card-items p");
    const imgEl = card.querySelector(".cards-images");
    const buyBtnEl = card.querySelector(".buy-btn");

    if (!titleEl || !priceTextEl || !imgEl) return;

    const title = titleEl.innerText;
    const priceText = priceTextEl.innerText;
    const img = imgEl.getAttribute("src");
    const rawPrice = buyBtnEl ? buyBtnEl.getAttribute("data-price") : "0";

    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    const existingIndex = favs.findIndex((item) => item.title === title);

    if (existingIndex !== -1) {
      favs.splice(existingIndex, 1);
      icon.classList.remove("active");
    } else {
      favs.push({ title, priceText, img, rawPrice });
      icon.classList.add("active");
    }

    localStorage.setItem("favorites", JSON.stringify(favs));
    updateFavBadge();
  }
});

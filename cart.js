document.addEventListener("DOMContentLoaded", function () {
  const cartContainer = document.getElementById("cart-items");
  if (!cartContainer) return;

  const modal = document.getElementById("delete-modal");
  const btnCancel = document.getElementById("modal-cancel");
  const btnConfirm = document.getElementById("modal-confirm");

  let itemIndexToDelete = null;

  function closeModal() {
    if (modal) modal.classList.remove("active");
    itemIndexToDelete = null;
  }

  if (modal && btnCancel && btnConfirm) {
    btnCancel.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    btnConfirm.addEventListener("click", () => {
      if (itemIndexToDelete !== null) {
        let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

        cartItems.splice(itemIndexToDelete, 1);
        localStorage.setItem("cartItems", JSON.stringify(cartItems));

        renderCart();
      }
      closeModal();
    });
  }

  function formatPrice(number) {
    return Number(number).toLocaleString("uk-UA");
  }

  function renderCart() {
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    if (cartItems.length === 0) {
      cartContainer.innerHTML = `
        <p class="empty-cart" style="color: white; text-align: center; margin-top: 50px; font-size: 18px;">
          Кошик поки що порожній.
        </p>`;
      return;
    }

    let cartHTML = '<div class="cart-items-list">';
    let totalGrandSum = 0;

    cartItems.forEach((item, index) => {
      const basePrice =
        parseInt(String(item.price).split(" ").join(""), 10) || 0;
      const itemTotalPrice = basePrice * item.quantity;
      totalGrandSum += itemTotalPrice;

      cartHTML += `
        <div class="cart-horizontal-card dark-theme" data-index="${index}">
          <div class="cart-image-wrapper">
            <img src="${item.img}" alt="${item.name}" />
          </div>
          <div class="cart-item-info">
            <h3 class="cart-title">${item.name}</h3>
          </div>
          <div class="cart-quantity-controls">
            <button class="qty-btn minus-btn" data-index="${index}">&minus;</button>
            <input type="number" class="qty-input" value="${item.quantity}" min="1" readonly>
            <button class="qty-btn plus-btn" data-index="${index}">+</button>
          </div>
          <div class="cart-price">
            <strong class="item-price-display">Ціна: ${formatPrice(itemTotalPrice)} грн</strong>
          </div>
          <button class="cart-options-btn" data-index="${index}" title="Видалити з кошика">&#10005;</button>
        </div>
      `;
    });

    cartHTML += "</div>";

    cartHTML += `
      <div class="cart-summary dark-theme">
        <div class="summary-text">
          <span>Загальна сума:</span>
          <strong class="total-price-display">${formatPrice(totalGrandSum)} грн</strong>
        </div>
        <a href="checkout.html" class="checkout-btn">Оформити замовлення</a>
      </div>
    `;

    cartContainer.innerHTML = cartHTML;
    initCartEvents();
  }

  function initCartEvents() {
    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    cartContainer.querySelectorAll(".plus-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const index = button.getAttribute("data-index");
        cartItems[index].quantity += 1;
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
        renderCart();
      });
    });

    cartContainer.querySelectorAll(".minus-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const index = button.getAttribute("data-index");
        if (cartItems[index].quantity > 1) {
          cartItems[index].quantity -= 1;
          localStorage.setItem("cartItems", JSON.stringify(cartItems));
          renderCart();
        }
      });
    });

    cartContainer.querySelectorAll(".cart-options-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const index = button.getAttribute("data-index");
        itemIndexToDelete = index;
        if (modal) {
          modal.classList.add("active");
        } else {
          console.error("Модальне вікно не знайдено у HTML!");
        }
      });
    });
  }

  renderCart();
});

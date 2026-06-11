document.addEventListener("DOMContentLoaded", () => {
  const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  const totalPriceDisplay = document.getElementById("checkout-total-price");
  const checkoutForm = document.getElementById("checkout-form");

  const successModal = document.getElementById("success-modal");
  const btnSuccessClose = document.getElementById("success-modal-close");

  if (cartItems.length === 0) {
    alert("Ваш кошик порожній. Додайте товари для оформлення замовлення.");
    window.location.href = "index.html";
    return;
  }

  let totalSum = 0;
  cartItems.forEach((item) => {
    const basePrice = parseInt(String(item.price).replace(/\D/g, ""), 10) || 0;
    totalSum += basePrice * item.quantity;
  });

  if (totalPriceDisplay) {
    totalPriceDisplay.innerText =
      Number(totalSum).toLocaleString("uk-UA") + " грн";
  }

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (successModal) {
        successModal.classList.add("active");
      }
    });
  }

  if (btnSuccessClose) {
    btnSuccessClose.addEventListener("click", () => {
      successModal.classList.remove("active");
      localStorage.removeItem("cartItems");

      window.location.href = "index.html";
    });
  }
});

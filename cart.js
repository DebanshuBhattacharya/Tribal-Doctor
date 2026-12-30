/* ============================================================
   TRIBAL DOCTOR — CART PAGE
   ============================================================ */

(function () {
  const cartRoot = document.getElementById("cartRoot");

  function renderEmpty() {
    cartRoot.innerHTML = `
      <div class="empty-state">
        <h2>Your cart is empty</h2>
        <p>Browse our botanicals and add something you'd like to try.</p>
        <a href="shop.html" class="btn btn-primary"><span>Continue Shopping</span></a>
      </div>
    `;
  }

  function itemTemplate(item, product) {
    const lineTotal = product.price * item.quantity;
    return `
      <div class="cart-item" data-id="${product.id}">
        <a href="product.html?id=${product.id}" class="cart-item-media">
          <img src="${product.image}" alt="${product.name}" />
        </a>
        <div class="cart-item-info">
          <a href="product.html?id=${product.id}"><h4>${product.name}</h4></a>
          <p class="cart-item-price">${formatPrice(product.price)} each</p>
          <button type="button" class="cart-item-remove" data-remove="${product.id}" aria-label="Hold to remove ${product.name}">Remove</button>
        </div>
        <div class="cart-item-qty">
          <button type="button" data-decrease="${product.id}" aria-label="Decrease quantity" ${item.quantity <= 1 ? "disabled" : ""}>−</button>
          <span>${item.quantity}</span>
          <button type="button" data-increase="${product.id}" aria-label="Increase quantity">+</button>
        </div>
        <div class="cart-item-total">${formatPrice(lineTotal)}</div>
      </div>
    `;
  }

  function render() {
    const cart = getCart();

    if (cart.length === 0) {
      renderEmpty();
      return;
    }

    const validItems = cart
      .map((item) => ({ item, product: getProductById(item.id) }))
      .filter((entry) => entry.product);

    if (validItems.length === 0) {
      renderEmpty();
      return;
    }

    const subtotal = getCartSubtotal();
    const delivery = getDeliveryCharge(subtotal);
    const total = subtotal + delivery;
    const remainingForFree = 999 - subtotal;

    cartRoot.innerHTML = `
      <div class="cart-layout">
        <div class="cart-items">
          ${validItems.map(({ item, product }) => itemTemplate(item, product)).join("")}
        </div>
        <div class="cart-summary">
          <h3>Order Summary</h3>
          <div class="cart-summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
          <div class="cart-summary-row"><span>Delivery</span><span>${delivery === 0 ? "Free" : formatPrice(delivery)}</span></div>
          <div class="cart-summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
          ${
            remainingForFree > 0
              ? `<p class="free-delivery-note">Add ${formatPrice(remainingForFree)} more for free delivery.</p>`
              : `<p class="free-delivery-note">You've unlocked free delivery.</p>`
          }
          <a href="checkout.html" class="btn btn-primary btn-block"><span>Proceed to Checkout</span></a>
        </div>
      </div>
    `;

    bindItemEvents();
  }

  function bindItemEvents() {
    cartRoot.querySelectorAll("[data-increase]").forEach((btn) => {
      btn.addEventListener("click", () => changeQuantity(btn.dataset.increase, 1));
    });
    cartRoot.querySelectorAll("[data-decrease]").forEach((btn) => {
      btn.addEventListener("click", () => changeQuantity(btn.dataset.decrease, -1));
    });
    cartRoot.querySelectorAll("[data-remove]").forEach((btn) => {
      holdToRemove(btn);
    });
  }

  const HOLD_MS = 1000; // keep in step with the fill transition in cart.css

  function holdToRemove(btn) {
    let timer = null;
    const start = () => {
      if (timer) return;
      btn.classList.add("is-holding");
      timer = setTimeout(() => removeItem(btn.dataset.remove), HOLD_MS);
    };
    const cancel = () => {
      clearTimeout(timer);
      timer = null;
      btn.classList.remove("is-holding");
    };

    // a quick tap shakes the button, a reminder to keep holding
    btn.addEventListener("pointerup", () => {
      if (!timer || !btn.animate) return;
      btn.animate(
        [0, -6, 6, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })),
        { duration: 350 },
      );
    });
    btn.addEventListener("pointerdown", (e) => {
      if (e.button === 0) start();
    });
    ["pointerup", "pointerleave", "pointercancel", "keyup", "blur"].forEach((type) =>
      btn.addEventListener(type, cancel),
    );
    // keyboard: hold Enter or Space
    btn.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      if (!e.repeat) start();
    });
    // no long-press menu on phones
    btn.addEventListener("contextmenu", (e) => e.preventDefault());
    // screen readers can't hold, so they activate twice instead
    btn.addEventListener("click", (e) => {
      if (e.detail !== 0) return;
      if (btn.dataset.armed) return removeItem(btn.dataset.remove);
      btn.dataset.armed = "true";
      btn.setAttribute("aria-label", "Activate again to remove");
    });
  }

  function changeQuantity(id, delta) {
    const cart = getCart();
    const entry = cart.find((i) => i.id === id);
    if (!entry) return;
    entry.quantity += delta;
    if (entry.quantity <= 0) {
      saveCart(cart.filter((i) => i.id !== id));
    } else {
      saveCart(cart);
    }
    render();
  }

  function removeItem(id) {
    const cart = getCart().filter((i) => i.id !== id);
    saveCart(cart);

    const row = [...cartRoot.querySelectorAll(".cart-item")].find(
      (el) => el.dataset.id === String(id),
    );
    if (!row || !row.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render();
      return;
    }

    row.style.pointerEvents = "none";
    row.style.overflow = "hidden";
    const height = `${row.offsetHeight}px`;
    const exit = row.animate(
      [
        { height, opacity: 1, transform: "none" },
        { height, opacity: 0, transform: "translateX(-60%) rotate(-3deg)", offset: 0.6 },
        {
          height: "0px",
          opacity: 0,
          transform: "translateX(-60%) rotate(-3deg)",
          paddingTop: 0,
          paddingBottom: 0,
          borderTopWidth: 0,
          borderBottomWidth: 0,
          marginBottom: "-16px", // the list gap
        },
      ],
      { duration: 600, easing: "ease-in-out", fill: "forwards" },
    );
    exit.onfinish = render;
  }

  /* mobile menu */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", mobileMenu.classList.contains("open"));
    });
  }

  render();
})();
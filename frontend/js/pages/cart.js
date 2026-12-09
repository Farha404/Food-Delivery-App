import { initLayout } from '../core/components.js';
import { cart } from '../core/cart.js';
import { api } from '../core/api.js';
import { storage } from '../core/storage.js';
import { $, $$, esc } from '../utils/dom.js';
import { money } from '../utils/format.js';

await initLayout();

function render()  {
  const items = cart.items();

  // If cart is empty
  if (!items.length) {
    $('#cart').innerHTML = `
      <div class="empty">
        <h2>Your cart is empty</h2>
        <p class="muted">Add dishes from a restaurant to get started.</p>
        <a class="btn btn--primary" href="/pages/restaurants.html">
          Browse restaurants
        </a>
      </div>
    `;
    return;
  }

  // Draw the cart items and order summary
  $('#cart').innerHTML = `
    <div class="cart">
      <div>
        ${items.map((i) => `
          <div class="cart-row">
            <img src="${esc(i.image)}" alt="${esc(i.name)}">

            <div class="cart-row__info">
              <h3>${esc(i.name)}</h3>
              <p class="muted">${money(i.price)}</p>
            </div>

            <div class="qty">
              <button data-id="${i.id}" data-d="-1" aria-label="Decrease quantity">−</button>
              <span>${i.qty}</span>
              <button data-id="${i.id}" data-d="1" aria-label="Increase quantity">+</button>
            </div>

            <strong>${money(i.price * i.qty)}</strong>

            <button  class="remove"  data-remove="${i.id}"  aria-label="Remove ${esc(i.name)} from cart"  title="Remove item">
                &times;
            </button>
          </div>
        `).join('')}
      </div>

      <aside class="card summary">
        <h3>Order summary</h3>

        <div class="summary__row">
          <span>Subtotal</span>
          <span>${money(cart.subtotal())}</span>
        </div>

        <div class="summary__row">
          <span>Delivery</span>
          <span>${money(cart.deliveryFee())}</span>
        </div>

        <div class="summary__row summary__total">
          <span>Total</span>
          <span>${money(cart.total())}</span>
        </div>

        <button class="btn btn--primary btn--block" id="checkout">
          Place order
        </button>
      </aside>
    </div>
  `;

  // Increase and decrease quantity
  $$('.qty button').forEach((b) => {
    b.addEventListener('click', () => {
      const id = Number(b.dataset.id);
      const change = Number(b.dataset.d);
      const item = cart.items().find((i) => i.id === id);

      if (!item) return;

      cart.setQty(id, item.qty + change);
      render();
    });
  });

  // Remove item completely
  $$('[data-remove]').forEach((b) => {
    b.addEventListener('click', () => {
      cart.remove(Number(b.dataset.remove));
      render();
    });
  });

  // Checkout
  $('#checkout').addEventListener('click', async () => {
    if (!storage.getUser()) {
      location.href = '/pages/login.html';
      return;
    }

    const button = $('#checkout');
    button.disabled = true;
    button.textContent = 'Placing order...';

    try {
      const order = await api.placeOrder({
        items: cart.items(),
        total: cart.total(),
      });

      cart.clear();

$('#cart').innerHTML = `
  <div class="empty order-success">
    <h2>Order #${esc(String(order?.id ?? ''))} placed!</h2>
    <p class="muted">Your food is being prepared.</p>

    <div class="order-progress" aria-label="Order progress">
      <div class="order-progress__step order-progress__step--active">
        <span class="order-progress__dot"></span>
        <span>Order placed</span>
      </div>

      <div class="order-progress__line"></div>

      <div class="order-progress__step">
        <span class="order-progress__dot"></span>
        <span>Preparing</span>
      </div>

      <div class="order-progress__line"></div>

      <div class="order-progress__step">
        <span class="order-progress__dot"></span>
        <span>On the way</span>
      </div>

      <div class="order-progress__line"></div>

      <div class="order-progress__step">
        <span class="order-progress__dot"></span>
        <span>Delivered</span>
      </div>
    </div>

    <a class="btn btn--primary" href="/pages/restaurants.html">
      Order more food
    </a>
  </div>
`;
    } catch (error) {
      button.disabled = false;
      button.textContent = 'Place order';
      alert('Could not place your order. Please try again.');
      console.error(error);
    }
  });
}

render();
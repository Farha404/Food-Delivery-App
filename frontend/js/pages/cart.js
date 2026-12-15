
import { initLayout } from '../core/components.js';
import { cart } from '../core/cart.js';
import { api } from '../core/api.js';
import { storage } from '../core/storage.js';
import { $, $$, esc } from '../utils/dom.js';
import { money } from '../utils/format.js';

import {
  rules,
  validateForm,
  attachLiveValidation,
  showFormError,
} from '../utils/validators.js';

// Temporary checkout validation schema.
// Member 9 can replace this with the official orderSchema later.
const orderSchema = {
  customerName: [rules.required, rules.name],

  phone: [
    rules.required,
    (v) => /^[+]?[0-9\s()-]{7,20}$/.test(v.trim())
      ? ''
      : 'Enter a valid phone number',
  ],

  address: [
    rules.required,
    (v) => v.trim().length >= 5
      ? ''
      : 'Address must be at least 5 characters',
  ],
};

await initLayout();

function render() {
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

  const user = storage.getUser() || {};

  // Draw cart items and order summary
  $('#cart').innerHTML = `
    <div class="cart">
      <div>
        ${items.map((i) => `
          <div class="cart-row">
            ${i.image
              ? `<img src="${esc(i.image)}" alt="${esc(i.name)}">`
              : ''
            }

            <div class="cart-row__info">
              <h3>${esc(i.name)}</h3>
              <p class="muted">${money(i.price)}</p>
            </div>

            <div class="qty">
              <button data-id="${esc(String(i.id))}" data-d="-1"
                aria-label="Decrease quantity">−</button>
              <span>${i.qty}</span>
              <button data-id="${esc(String(i.id))}" data-d="1"
                aria-label="Increase quantity">+</button>
            </div>

            <strong>${money(i.price * i.qty)}</strong>

            <button class="remove"
              data-remove="${esc(String(i.id))}"
              aria-label="Remove ${esc(i.name)} from cart"
              title="Remove item">
              &times;
            </button>
          </div>
        `).join('')}
      </div>


<aside class="checkout-sidebar">

  <form id="checkout-form" novalidate>
    <section class="card delivery-card">
      <h3>Delivery information</h3>
      <p class="checkout-description">
        Where should we deliver your order?
      </p>

      <div class="form__alert" role="alert" hidden></div>

      <div class="field">
        <label for="customerName">Customer name</label>
        <input id="customerName" name="customerName" type="text"
          value="${esc(user.name || '')}"
          placeholder="Enter your full name" autocomplete="name">
        <span class="field__error" id="customerName-error"
          aria-live="polite"></span>
      </div>

      <div class="field">
        <label for="phone">Phone number</label>
        <input id="phone" name="phone" type="tel"
          placeholder="Enter your phone number" autocomplete="tel">
        <span class="field__error" id="phone-error"
          aria-live="polite"></span>
      </div>

      <div class="field">
        <label for="address">Delivery address</label>
        <input id="address" name="address" type="text"
          placeholder="Enter your delivery address"
          autocomplete="street-address">
        <span class="field__error" id="address-error"
          aria-live="polite"></span>
      </div>

      <div class="field">
        <label for="notes">Additional notes (optional)</label>
        <textarea id="notes" name="notes"
          placeholder="Any special delivery instructions?"
          rows="3"></textarea>
      </div>
    </section>

    <section class="card summary">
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

      <button class="btn btn--primary btn--block"
        type="submit" id="checkout">
        Place order
      </button>
    </section>

  </form>
</aside>

    </div>
  `;

  // Increase and decrease quantity
  $$('.qty button').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.id;
      const change = Number(button.dataset.d);

      const item = cart.items().find(
        (i) => String(i.id) === id
      );

      if (!item) return;

      cart.setQty(id, item.qty + change);
      render();
    });
  });

  // Remove item completely
  $$('[data-remove]').forEach((button) => {
    button.addEventListener('click', () => {
      cart.remove(button.dataset.remove);
      render();
    });
  });

  // Checkout form validation
  const form = $('#checkout-form');

  attachLiveValidation(form, orderSchema);

  // Submit order
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // User must be logged in
    if (!storage.getUser()) {
      location.href = '/pages/login.html';
      return;
    }

    // Validate form
    if (!validateForm(form, orderSchema)) return;

    const button = $('#checkout');

    button.disabled = true;
    button.textContent = 'Placing order...';

    showFormError(form, '');

    try {
      const items = cart.items();

      const restaurantNames = [
        ...new Set(items.map((i) => i.restaurantName).filter(Boolean)),
      ];

      const payload = {
        customerName: form.elements.customerName.value.trim(),
        phone: form.elements.phone.value.trim(),
        address: form.elements.address.value.trim(),
        notes: form.elements.notes.value.trim(),
        restaurant: restaurantNames.join(', '),
        items: items.map((i) => ({
          name: i.name,
          price: Number(i.price),
          quantity: i.qty,
          restaurantId: i.restaurantId,
          menuItemId: i.id,
        })),
      };

      const order = await api.placeOrder(payload);

      // Clear cart only after successful response
      cart.clear();

      // Display the real order status from MongoDB
      await showOrderTracking(order._id ?? order.id);
    } catch (error) {
      showFormError(
        form,
        error.message || 'Could not place your order. Please try again.'
      );

      button.disabled = false;
      button.textContent = 'Place order';

      console.error('Checkout error:', error);
    }
  });
}

async function showOrderTracking(orderId) {
  const container = $('#cart');

  async function loadOrder() {
    try {
      const response = await fetch(`/api/orders/${encodeURIComponent(orderId)}`);
      const order = await response.json();

      if (!response.ok) {
        throw new Error(order.error || 'Could not retrieve order.');
      }

      const stages = [
        'pending',
        'preparing',
        'on the way',
        'delivered'
      ];

      const currentStage = stages.indexOf(order.status);

      if (order.status === 'cancelled') {
        container.innerHTML = `
          <div class="empty order-success">
            <h2>Order #${esc(String(order._id ?? order.id))}</h2>
            <p class="muted">Unfortunately, this order was cancelled.</p>
            <button class="btn btn--primary" id="refresh-order">
              Refresh status
            </button>
            <a class="btn btn--primary" href="/pages/restaurants.html">
              Order more food
            </a>
          </div>
        `;
      } else {
        const labels = [
          'Order placed',
          'Preparing',
          'On the way',
          'Delivered'
        ];

        const progressHTML = labels.map((label, index) => `
          <div class="order-progress__step ${
            index <= currentStage
              ? 'order-progress__step--active'
              : ''
          }">
            <span class="order-progress__dot"></span>
            <span>${label}</span>
          </div>
          ${index < labels.length - 1
            ? '<div class="order-progress__line"></div>'
            : ''}
        `).join('');

        container.innerHTML = `
          <div class="empty order-success">
            <h2>Order #${esc(String(order._id ?? order.id))}</h2>
            <p class="muted">
              ${
                currentStage === 3
                  ? 'Your order has been delivered!'
                  : `Current status: ${esc(order.status)}`
              }
            </p>

            <div class="order-progress" aria-label="Order progress">
              ${progressHTML}
            </div>

            <button class="btn btn--primary" id="refresh-order">
              Refresh status
            </button>

            <a class="btn btn--primary" href="/pages/restaurants.html">
              Order more food
            </a>
          </div>
        `;
      }

      $('#refresh-order').addEventListener('click', loadOrder);

    } catch (error) {
      container.innerHTML = `
        <div class="empty order-success">
          <h2>Order placed!</h2>
          <p class="muted">${esc(error.message)}</p>
          <button class="btn btn--primary" id="refresh-order">
            Try again
          </button>
        </div>
      `;

      $('#refresh-order').addEventListener('click', loadOrder);
    }
  }

  await loadOrder();
}

render();
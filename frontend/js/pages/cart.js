import { initLayout } from '../core/components.js';
import { cart } from '../core/cart.js';
import { api } from '../core/api.js';
import { storage } from '../core/storage.js';
import { $, $$, esc } from '../utils/dom.js';
import { money } from '../utils/format.js';
await initLayout();
const FEE = 20;
function render() {
  const items = cart.items();
  if (!items.length) { $('#cart').innerHTML = '<div class="empty"><h2>Your cart is empty</h2><p class="muted">Add dishes from a restaurant to get started.</p><a class="btn btn--primary" href="/pages/restaurants.html">Browse restaurants</a></div>'; return; }
  $('#cart').innerHTML = `
  <div class="cart"><div>${items.map((i) => `
    <div class="cart-row"><img src="${i.image}" alt=""><div class="cart-row__info"><h3>${esc(i.name)}</h3><p class="muted">${money(i.price)}</p></div>
      <div class="qty"><button data-id="${i.id}" data-d="-1" aria-label="Decrease">-</button><span>${i.qty}</span><button data-id="${i.id}" data-d="1" aria-label="Increase">+</button></div>
      <strong>${money(i.price * i.qty)}</strong></div>`).join('')}</div>
    <aside class="card summary"><h3>Order summary</h3>
      <div class="summary__row"><span>Subtotal</span><span>${money(cart.subtotal())}</span></div>
      <div class="summary__row"><span>Delivery</span><span>${money(FEE)}</span></div>
      <div class="summary__row summary__total"><span>Total</span><span>${money(cart.subtotal() + FEE)}</span></div>
      <button class="btn btn--primary btn--block" id="checkout">Place order</button></aside></div>`;
  $$('.qty button').forEach((b) => b.addEventListener('click', () => {
    const it = items.find((i) => i.id == b.dataset.id); cart.setQty(it.id, it.qty + +b.dataset.d); render();
  }));
  $('#checkout').addEventListener('click', async () => {
    if (!storage.getUser()) { location.href = '/pages/login.html'; return; }
    const o = await api.placeOrder({ items, total: cart.subtotal() + FEE }); cart.clear();
    $('#cart').innerHTML = `<div class="empty"><h2>Order #${o.id} placed</h2><p class="muted">Your food is being prepared.</p></div>`;
  });
}
render();

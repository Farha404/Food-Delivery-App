import { initLayout } from '../core/components.js';
import { api } from '../core/api.js';
import { cart } from '../core/cart.js';
import { $, $$, esc, param } from '../utils/dom.js';
import { money } from '../utils/format.js';
await initLayout();
const id = param('id');
const [r, menu] = await Promise.all([api.getRestaurant(id), api.getMenu(id)]);
if (!r) { $('#content').innerHTML = '<p class="empty">Restaurant not found. <a href="/pages/restaurants.html">Browse restaurants</a></p>'; }
else {
  document.title = `${r.name} - Foodly`;
  $('#head').innerHTML = `<img src="${r.image}" alt=""><div><h1>${esc(r.name)}</h1>
    <p class="muted">${esc(r.cuisine)} - &#9733; ${r.rating} - ${r.etaMin} min</p></div>`;
  $('#menu').innerHTML = menu.map((m) => `
    <div class="menu-item"><img src="${m.image}" alt="">
      <div class="menu-item__info"><h3>${esc(m.name)}</h3><p class="muted">${esc(m.description)}</p></div>
      <strong>${money(m.price)}</strong><button class="btn btn--primary" data-id="${m.id}">Add</button></div>`).join('');
  $$('#menu button').forEach((b) => b.addEventListener('click', () => {
    const m = menu.find((x) => x.id == b.dataset.id);
    cart.add({ id: m.id, name: m.name, price: m.price, image: m.image, restaurantId: r.id });
    b.textContent = 'Added'; setTimeout(() => (b.textContent = 'Add'), 900);
  }));
}

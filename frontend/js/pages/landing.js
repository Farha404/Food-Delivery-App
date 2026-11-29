import { initLayout } from '../core/components.js';
import { api } from '../core/api.js';
import { categories } from '../mock/data.js';
import { $, esc } from '../utils/dom.js';
await initLayout();
const feats = (await api.getRestaurants()).slice(0, 3);
$('#featured').innerHTML = feats.map((r) => `
  <a class="card" href="/pages/restaurant.html?id=${r.id}">
    <img class="img-featured" src="${r.image}" alt="${esc(r.name)}">
    <div class="card__body"><h3>${esc(r.name)}</h3><p class="muted">${esc(r.cuisine)} - ${r.etaMin} min</p></div>
  </a>`).join('');
$('#categories').innerHTML = categories.map((c, i) => `
  <div class="category"><img class="img-category" src="/assets/images/cat-${i + 1}-120x120.jpg" alt=""><p>${esc(c)}</p></div>`).join('');
$('#search-form').addEventListener('submit', (e) => {
  e.preventDefault(); location.href = `/pages/restaurants.html?q=${encodeURIComponent($('#search-input').value)}`;
});

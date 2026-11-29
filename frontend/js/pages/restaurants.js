import { initLayout } from '../core/components.js';
import { api } from '../core/api.js';
import { $, esc, param } from '../utils/dom.js';
import { money } from '../utils/format.js';
await initLayout();
const all = await api.getRestaurants();
$('#q').value = param('q') || '';
const cuisines = [...new Set(all.map((r) => r.cuisine))];
$('#cuisine').innerHTML = '<option value="">All cuisines</option>' + cuisines.map((c) => `<option>${esc(c)}</option>`).join('');
function render() {
  const q = $('#q').value.toLowerCase(), c = $('#cuisine').value;
  const list = all.filter((r) => r.name.toLowerCase().includes(q) && (!c || r.cuisine === c));
  $('#list').innerHTML = list.length ? list.map((r) => `
    <a class="card" href="/pages/restaurant.html?id=${r.id}">
      <img class="card__img" src="${r.image}" alt="${esc(r.name)}">
      <div class="card__body"><h3>${esc(r.name)}</h3><span class="tag">${esc(r.cuisine)}</span>
      <div class="resto__meta"><span>&#9733; ${r.rating}</span><span>${r.etaMin} min</span><span>${money(r.deliveryFee)} delivery</span></div></div>
    </a>`).join('') : '<p class="muted">No restaurants match your search. Try another name or cuisine.</p>';
}
$('#q').addEventListener('input', render); $('#cuisine').addEventListener('change', render); render();

import { initLayout } from '../core/components.js';
import { api } from '../core/api.js';
import { $, $$, esc, param } from '../utils/dom.js';
import { money } from '../utils/format.js';

// Shown when a restaurant photo is missing, so cards never look broken.
const FALLBACK_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="380" height="260" viewBox="0 0 380 260">' +
  '<rect width="380" height="260" fill="#e9e4da"/>' +
  '<text x="190" y="140" font-size="64" text-anchor="middle">🍽️</text></svg>'
);

const state = {
  all: [],
  q: (param('q') || '').trim(),
  cuisine: param('cuisine') || '',
  minRating: 0,
  sort: 'rating',
};

const sorters = {
  rating: (a, b) => b.rating - a.rating,
  eta: (a, b) => a.etaMin - b.etaMin,
  fee: (a, b) => a.deliveryFee - b.deliveryFee,
  name: (a, b) => a.name.localeCompare(b.name),
};

function filtered() {
  const q = state.q.toLowerCase();
  return state.all
    .filter((r) => !q || r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q))
    .filter((r) => !state.cuisine || r.cuisine === state.cuisine)
    .filter((r) => r.rating >= state.minRating)
    .sort(sorters[state.sort]);
}

function cardHtml(r) {
  const fee = r.deliveryFee > 0 ? `${money(r.deliveryFee)} delivery` : 'Free delivery';
  return `
    <a class="card" href="/pages/restaurant.html?id=${r.id}">
      <div class="card__media">
        <img class="card__img" src="${esc(r.image)}" alt="${esc(r.name)}" width="380" height="260" loading="lazy">
        <span class="card__rating"><span aria-hidden="true">&#9733;</span> ${Number(r.rating).toFixed(1)}</span>
      </div>
      <div class="card__body">
        <span class="card__tag">${esc(r.cuisine)}</span>
        <h3 class="card__title">${esc(r.name)}</h3>
        <p class="card__text">${esc(r.description || '')}</p>
        <div class="card__meta">
          <span>&#9201; ${r.etaMin} min</span>
          <span>${fee}</span>
        </div>
      </div>
    </a>`;
}

function renderChips() {
  const cuisines = [...new Set(state.all.map((r) => r.cuisine))];
  const chips = ['', ...cuisines].map((c) =>
    `<button type="button" class="chip" data-cuisine="${esc(c)}" aria-pressed="${state.cuisine === c}">${c ? esc(c) : 'All'}</button>`
  );
  $('#chips').innerHTML = chips.join('');
}

function render() {
  const list = filtered();
  $('#list').innerHTML = list.map(cardHtml).join('');
  $$('.card__img', $('#list')).forEach((img) => {
    img.addEventListener('error', () => { img.src = FALLBACK_IMG; }, { once: true });
  });
  $('#empty').hidden = list.length > 0;
  $('#count').textContent = list.length
    ? `Showing ${list.length} of ${state.all.length} restaurants`
    : '';
  $$('.chip').forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.cuisine === state.cuisine)));
}

function reset() {
  Object.assign(state, { q: '', cuisine: '', minRating: 0, sort: 'rating' });
  $('#q').value = '';
  $('#rating').value = '0';
  $('#sort').value = 'rating';
  render();
}

function bindEvents() {
  $('#q').addEventListener('input', (e) => { state.q = e.target.value.trim(); render(); });
  $('#rating').addEventListener('change', (e) => { state.minRating = Number(e.target.value); render(); });
  $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('#chips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.cuisine = chip.dataset.cuisine;
    render();
  });
  $('#reset').addEventListener('click', reset);
}

async function init() {
  await initLayout();
  state.all = await api.getRestaurants();
  $('#q').value = state.q;
  renderChips();
  bindEvents();
  render();
}

init();

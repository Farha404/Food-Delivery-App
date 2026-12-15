
// Manage page: restaurants table + delete (Member 2).
import { initLayout } from '../core/components.js';
import { api } from '../core/api.js';
import { $, esc } from '../utils/dom.js';
import { money } from '../utils/format.js';

const FALLBACK_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">' +
  '<rect width="48" height="48" fill="#e9e4da"/>' +
  '<text x="24" y="31" font-size="22" text-anchor="middle">🍽️</text></svg>'
);

const tbody = $('#restaurants-body');
const section = $('.restaurants-section');
let restaurants = [];

let errorBox = null;

function showError(message) {
  if (!errorBox) {
    errorBox = document.createElement('div');
    errorBox.className = 'form__alert';
    errorBox.setAttribute('role', 'alert');

    const tableWrap = $('.table-container', section);
    section.insertBefore(errorBox, tableWrap);
  }

  errorBox.textContent = message;
  errorBox.hidden = !message;
}

function rowHtml(r) {
  const img = r.image || FALLBACK_IMG;

  return `
    <tr data-id="${esc(r.id)}">
      <td>
        <img src="${esc(img)}" alt="${esc(r.name)}"
          onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
      </td>
      <td>${esc(r.name)}</td>
      <td>${esc(r.cuisine)}</td>
      <td>${esc(r.rating)}</td>
      <td>${esc(r.etaMin)} min</td>
      <td>${esc(money(r.deliveryFee))}</td>
      <td>
        <div class="table-actions">
          <button type="button" class="btn btn--outline" data-action="edit">
            Edit
          </button>
          <button type="button" class="btn btn--outline" data-action="delete">
            Delete
          </button>
        </div>
      </td>
    </tr>`;
}

function render() {
  if (restaurants.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="7" style="text-align:center">No restaurants yet</td></tr>';
    return;
  }

  tbody.innerHTML = restaurants.map(rowHtml).join('');
}

async function loadTable() {
  showError('');

  try {
    restaurants = await api.getRestaurants();
    render();
  } catch (err) {
    restaurants = [];
    tbody.innerHTML = '';
    showError(err.message || 'Could not load the restaurants. Please try again.');
  }
}

function resetActions(actions) {
  actions.innerHTML = `
    <button type="button" class="btn btn--outline" data-action="edit">
      Edit
    </button>
    <button type="button" class="btn btn--outline" data-action="delete">
      Delete
    </button>
  `;
}

function showDeleteConfirmation(actions) {
  actions.innerHTML = `
    <span>Are you sure?</span>
    <button type="button" class="btn btn--danger" data-action="confirm-delete">
      Confirm
    </button>
    <button type="button" class="btn btn--outline" data-action="cancel-delete">
      Cancel
    </button>
  `;
}

tbody.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const row = button.closest('tr');
  const id = row.dataset.id;
  const actions = button.closest('.table-actions');
  const restaurant = restaurants.find((r) => r.id === id);

  if (!restaurant) return;

  if (button.dataset.action === 'edit') {
    document.dispatchEvent(
      new CustomEvent('restaurant:edit', { detail: restaurant })
    );
    return;
  }

  if (button.dataset.action === 'delete') {
    showDeleteConfirmation(actions);
    return;
  }

  if (button.dataset.action === 'cancel-delete') {
    resetActions(actions);
    return;
  }

  if (button.dataset.action === 'confirm-delete') {
    const confirmButton = button;
    confirmButton.disabled = true;

    const cancelButton = actions.querySelector('[data-action="cancel-delete"]');
    cancelButton.disabled = true;

    try {
      await api.deleteRestaurant(id);
      await loadTable();
    } catch (err) {
      resetActions(actions);
      showError(err.message || 'Could not delete the restaurant. Please try again.');
    }
  }
});

document.addEventListener('restaurants:changed', loadTable);

await initLayout();
loadTable();

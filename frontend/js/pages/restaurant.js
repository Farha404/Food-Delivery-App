import { initLayout } from '../core/components.js';
import { api } from '../core/api.js';
import { cart } from '../core/cart.js';
import { $, $$, esc, param } from '../utils/dom.js';
import { money } from '../utils/format.js';

async function showPage() {
  await initLayout();

  // ---------------------------- PHASE 1  ----------------------------

  // const id = param('id');
  // const restaurant = await api.getRestaurant(id);
  // if (!restaurant) {
  //   showNotFound();
  //   return;
  // }
  // const menu = await api.getMenu(id);
  // document.title = `${restaurant.name} - Foodly`;
  // showHeader(restaurant);
  // showMenu(menu, restaurant);

  // ---------------------------- PHASE 2----------------------------

  try {
    const restaurant = await api.getRestaurant(param('id'));
    document.title = `${restaurant.name} - Foodly`;
    showHeader(restaurant);
    showMenu(restaurant.menu || [], restaurant);
  } catch (error) {
    if (error.status === 404 || error.status === 400) {
      showNotFound();
    } else {
      showError(error.message);
    }
  }
}

function showNotFound() {
  $('#content').innerHTML = `
    <p class="empty">
      Restaurant not found.
      <a href="/pages/restaurants.html">Browse restaurants</a>
    </p>`;
}

function showError(message) {
  $('#content').innerHTML = `<p class="empty">Could not load the menu: ${esc(message)}</p>`;
}

function showHeader(restaurant) {
  $('#head').innerHTML = `
    <img src="${esc(restaurant.image)}" alt="${esc(restaurant.name)}">
    <div>
      <h1>${esc(restaurant.name)}</h1>
      <p class="muted">${esc(restaurant.cuisine)} - ★ ${restaurant.rating} - ${restaurant.etaMin} min</p>
    </div>`;
}

function showMenu(menu, restaurant) {
  if (menu.length === 0) {
    $('#menu').innerHTML = '<p class="empty">No menu items available yet.</p>';
    return;
  }

  const groups = {};
  menu.forEach((item) => {
    const name = item.category || 'Menu';
    if (!groups[name]) groups[name] = [];
    groups[name].push(item);
  });

  let html = '';
  Object.keys(groups).forEach((name) => {
    if (name !== 'Menu') {
      html += `<h3 class="menu-category">${esc(name)}</h3>`;
    }
    groups[name].forEach((item) => {
      html += menuItemHtml(item);
    });
  });
  $('#menu').innerHTML = html;

  addCartButtons(menu, restaurant);
}

function menuItemHtml(item) {
 
  const image = item.image ? `<img src="${esc(item.image)}" alt="${esc(item.name)}">` : '';

  return `
    <div class="menu-item">
      ${image}
      <div class="menu-item__info">
        <h4>${esc(item.name)}</h4>
        <p class="muted">${esc(item.description)}</p>
      </div>
      <strong>${money(item.price)}</strong>
      <button class="btn btn--primary" data-id="${esc(item.id)}">Add</button>
    </div>`;
}

function addCartButtons(menu, restaurant) {
  $$('#menu button').forEach((button) => {
    button.addEventListener('click', () => {
      
      const item = menu.find((m) => m.id === button.dataset.id);

      cart.add({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        restaurantId: restaurant.id,
        // PHASE 2 (new): the cart needs these two to calculate the delivery fee and send the order
        restaurantName: restaurant.name,
        deliveryFee: restaurant.deliveryFee,
      });

      button.textContent = 'Added';
      button.disabled = true;
      setTimeout(() => {
        button.textContent = 'Add';
        button.disabled = false;
      }, 900);
    });
  });
}

showPage();

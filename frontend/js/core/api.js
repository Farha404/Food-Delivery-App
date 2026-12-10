
// ---------------------------- PHASE 1----------------------------
// import { restaurants, menuItems } from '../mock/data.js';
// const delay = (v) => new Promise((r) => setTimeout(() => r(v), 150));
//
// export const api = {
//   getRestaurants: async () => delay(restaurants),
//   getRestaurant: async (id) => delay(restaurants.find((r) => r.id == id)),
//   getMenu: async (restaurantId) => delay(menuItems.filter((m) => m.restaurantId == restaurantId)),
//   login: async ({ email }) => delay({ token: 'fake-token', user: { id: 1, name: email.split('@')[0], email } }),
//   register: async ({ name, email }) => delay({ token: 'fake-token', user: { id: 1, name, email } }),
//   placeOrder: async (order) => delay({ id: Date.now(), status: 'preparing', ...order }),
// };

// ---------------------------- PHASE 2----------------------------

async function request(url, options = {}) {
  const res = await fetch(url, options);

  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    data = null;
  }

  if (!res.ok) {
    const error = new Error((data && data.error) || 'Something went wrong');
    error.status = res.status;
    throw error;
  }
  return data;
}


function sendJson(method, url, body) {
  return request(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

// Same as Phase 1 "delay": still used by login and register (no user backend)
function fakeWait(value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), 150));
}

export const api = {
  getRestaurants: (params = {}) => {
    const query = new URLSearchParams();
    Object.keys(params).forEach((key) => {
      if (params[key] !== '' && params[key] !== undefined && params[key] !== null) {
        query.append(key, params[key]);
      }
    });
    const text = query.toString();
    return request('/api/restaurants' + (text ? '?' + text : ''));
  },


  getRestaurant: (id) => request(`/api/restaurants/${id}`),

  getMenu: async (id) => {
    const restaurant = await request(`/api/restaurants/${id}`);
    return restaurant.menu || [];
  },

 
  createRestaurant: (data) => sendJson('POST', '/api/restaurants', data),
  updateRestaurant: (id, data) => sendJson('PUT', `/api/restaurants/${id}`, data),
  deleteRestaurant: (id) => request(`/api/restaurants/${id}`, { method: 'DELETE' }),

  placeOrder: (order) => sendJson('POST', '/api/orders', order),

  // unchanged from Phase 1: login and register stay local (no user backend)
  login: async ({ email }) =>
    fakeWait({ token: 'fake-token', user: { id: 1, name: email.split('@')[0], email } }),
  register: async ({ name, email }) =>
    fakeWait({ token: 'fake-token', user: { id: 1, name, email } }),
};

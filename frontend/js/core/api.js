// ALL data access goes through here. Phase 2: swap bodies for fetch('/api/...').
import { restaurants, menuItems } from '../mock/data.js';
const delay = (v) => new Promise((r) => setTimeout(() => r(v), 150));

export const api = {
  getRestaurants: async () => delay(restaurants),
  getRestaurant: async (id) => delay(restaurants.find((r) => r.id == id)),
  getMenu: async (restaurantId) => delay(menuItems.filter((m) => m.restaurantId == restaurantId)),
  login: async ({ email }) => delay({ token: 'fake-token', user: { id: 1, name: email.split('@')[0], email } }),
  register: async ({ name, email }) => delay({ token: 'fake-token', user: { id: 1, name, email } }),
  placeOrder: async (order) => delay({ id: Date.now(), status: 'preparing', ...order }),
};
/* Phase 2 example:
const j = (r) => { if (!r.ok) throw new Error(r.statusText); return r.json(); };
getRestaurants: () => fetch('/api/restaurants').then(j),
*/

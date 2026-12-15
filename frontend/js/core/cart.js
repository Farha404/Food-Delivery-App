
import { storage } from './storage.js';

export const cart = {
  // Return all cart items
  items: () => storage.getCart(),

  // Count the total number of individual items
  count: () => storage.getCart().reduce((n, i) => n + i.qty, 0),

  // Calculate the price of all food before delivery
  subtotal: () => storage.getCart().reduce((s, i) => s + i.price * i.qty, 0),

  // Add an item to the cart
  add(item) {
    if (!item || item.id == null || !Number.isFinite(Number(item.price)) || Number(item.price) < 0) {
      return;
    }

    const c = storage.getCart();
    const f = c.find((i) => i.id === item.id);

    if (f) {
      f.qty++;
    } else {
      c.push({ ...item, qty: 1 });
    }

    storage.setCart(c);
  },

  // Set the quantity of an item
  setQty(id, qty) {
    if (!Number.isInteger(qty)) return;

    const c = storage.getCart();

    if (qty <= 0) {
      storage.setCart(c.filter((i) => i.id !== id));
    } else {
      storage.setCart(c.map((i) => (i.id === id ? { ...i, qty } : i)));
    }
  },

  // Remove an item completely
  remove(id) {
    storage.setCart(storage.getCart().filter((i) => i.id !== id));
  },

  // Calculate delivery fee once per restaurant
  deliveryFee() {
    const items = storage.getCart();
    const feesByRestaurant = new Map();

    items.forEach((item) => {
      if (item.restaurantId == null) return;

      const restaurantId = String(item.restaurantId);

      if (!feesByRestaurant.has(restaurantId)) {
        feesByRestaurant.set(
          restaurantId,
          Number(item.deliveryFee) || 0
        );
      }
    });

    return [...feesByRestaurant.values()].reduce(
      (sum, fee) => sum + fee,
      0
    );
  },

  // Calculate final price including delivery
  total() {
    return this.subtotal() + this.deliveryFee();
  },

  // Empty the cart
  clear: () => storage.setCart([]),
};

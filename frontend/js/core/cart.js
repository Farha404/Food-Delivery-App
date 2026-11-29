import { storage } from './storage.js';
export const cart = {
  items: () => storage.getCart(),
  count: () => storage.getCart().reduce((n, i) => n + i.qty, 0),
  subtotal: () => storage.getCart().reduce((s, i) => s + i.price * i.qty, 0),
  add(item) {
    const c = storage.getCart(); const f = c.find((i) => i.id === item.id);
    f ? f.qty++ : c.push({ ...item, qty: 1 }); storage.setCart(c);
  },
  setQty(id, qty) {
    storage.setCart(storage.getCart().map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0));
  },
  clear: () => storage.setCart([]),
};

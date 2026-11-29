const get = (k, d = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const set = (k, v) => localStorage.setItem(k, JSON.stringify(v));
export const storage = {
  get, set, remove: (k) => localStorage.removeItem(k),
  getCart: () => get('cart', []),
  setCart: (c) => { set('cart', c); document.dispatchEvent(new CustomEvent('cart:changed')); },
  getUser: () => get('user'),
  setUser: (u) => set('user', u),
  logout: () => { localStorage.removeItem('user'); localStorage.removeItem('token'); },
};

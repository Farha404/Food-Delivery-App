import { toggleTheme } from './theme.js';
import { cart } from './cart.js';
import { storage } from './storage.js';

async function load(id, url) {
  const el = document.getElementById(id); if (!el) return;
  el.innerHTML = await (await fetch(url)).text();
}
function refreshBadge() { const b = document.getElementById('cart-badge'); if (b) b.textContent = cart.count(); }

export async function initLayout() {
  await Promise.all([load('navbar', '/components/navbar.html'), load('footer', '/components/footer.html')]);
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
  const user = storage.getUser(); const a = document.getElementById('auth-link');
  if (user && a) { a.textContent = `Hi, ${user.name} (log out)`; a.href = '#'; a.onclick = (e) => { e.preventDefault(); storage.logout(); location.reload(); }; }
  refreshBadge(); document.addEventListener('cart:changed', refreshBadge);
}

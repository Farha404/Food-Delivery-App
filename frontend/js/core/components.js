// Loads the shared navbar and footer into every page.
// Paths start with "/" so they work from any folder depth
// (the server must be opened on the frontend/ folder).

async function loadComponent(placeholderId, url) {
  const placeholder = document.getElementById(placeholderId);
  if (!placeholder) return; // this page doesn't use this component

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    placeholder.innerHTML = await response.text();
  } catch (error) {
    console.error(`Could not load ${url}:`, error);
  }
}

// The three helpers below import other members' files only when needed,
// so a bug in one of those files cannot stop the navbar from loading.

async function setupThemeToggle() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  try {
    const { toggleTheme } = await import('./theme.js');
    button.addEventListener('click', toggleTheme);
  } catch (error) {
    console.error('Theme toggle failed:', error);
  }
}

async function setupCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  try {
    const { cart } = await import('./cart.js');
    const update = () => { badge.textContent = cart.count(); };
    update();
    document.addEventListener('cart:changed', update);
  } catch (error) {
    console.error('Cart badge failed:', error);
  }
}

async function setupAuthLink() {
  const link = document.getElementById('auth-link');
  if (!link) return;
  try {
    const { storage } = await import('./storage.js');
    const user = storage.getUser();
    if (!user) return; // not logged in: keep the "Log in" link
    link.textContent = `Hi, ${user.name} (log out)`;
    link.href = '#';
    link.addEventListener('click', (event) => {
      event.preventDefault();
      storage.logout();
      location.reload();
    });
  } catch (error) {
    console.error('Auth link failed:', error);
  }
}

// Call this once per page: await initLayout();
// It resolves, and fires "components:loaded" on document,
// after the navbar and footer are in the page.
export async function initLayout() {
  await Promise.all([
    loadComponent('navbar', '/components/navbar.html'),
    loadComponent('footer', '/components/footer.html'),
  ]);
  await Promise.all([setupThemeToggle(), setupCartBadge(), setupAuthLink()]);
  document.dispatchEvent(new CustomEvent('components:loaded'));
}
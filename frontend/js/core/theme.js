// Load in <head> (type=module) so the theme is applied before first paint of body content.
const saved = localStorage.getItem('theme');
const pref = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
document.documentElement.dataset.theme = saved ? JSON.parse(saved) : pref;
export function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', JSON.stringify(next));
}


import { initLayout } from '../core/components.js';

const TEAM = [
  { name: 'Member 1', role: 'Design tokens, theme & landing skeleton' },
  { name: 'Member 2', role: 'Navbar, buttons & hero' },
  { name: 'Member 3', role: 'Landing page sections' },
  { name: 'Member 4', role: 'Landing page sections' },
  { name: 'Member 5', role: 'Landing sections & footer' },
  { name: 'Member 6', role: 'Restaurants page & cards' },
  { name: 'Member 7', role: 'Restaurant menu page' },
  { name: 'Member 8', role: 'Cart page' },
  { name: 'Member 9', role: 'Login & register' },
  { name: 'Member 10', role: 'About page, loader, images & final check' },
];

function renderTeam() {
  const grid = document.getElementById('team-grid');
  if (!grid) return;

  grid.innerHTML = TEAM.map(
    (member, index) => `
      <article class="team-card">
        <div class="team-card__avatar" aria-hidden="true">
          ${index + 1}
        </div>
        <h3>${member.name}</h3>
        <p class="about-muted">${member.role}</p>
      </article>
    `
  ).join('');
}

renderTeam();
await initLayout();

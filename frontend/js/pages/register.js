import { initLayout } from '../core/components.js';
import { api } from '../core/api.js';
import { storage } from '../core/storage.js';
import { rules, validateForm } from '../utils/validators.js';
import { $ } from '../utils/dom.js';
await initLayout();
$('#form').addEventListener('submit', async (e) => {
  e.preventDefault(); const f = e.target;
  const ok = validateForm(f, { name: [rules.required], email: [rules.required, rules.email], password: [rules.password] });
  if (!ok) return;
  const { token, user } = await api.register({ name: f.name.value, email: f.email.value, password: f.password.value });
  storage.set('token', token); storage.setUser(user); location.href = '/index.html';
});

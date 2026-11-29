import { initLayout } from '../core/components.js';
import { api } from '../core/api.js';
import { storage } from '../core/storage.js';
import { rules, validateForm } from '../utils/validators.js';
import { $ } from '../utils/dom.js';
await initLayout();
$('#form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validateForm(e.target, { email: [rules.required, rules.email], password: [rules.required] })) return;
  const { token, user } = await api.login({ email: e.target.email.value, password: e.target.password.value });
  storage.set('token', token); storage.setUser(user); location.href = '/index.html';
});

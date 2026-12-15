import { initLayout } from "../core/components.js";
import { api } from "../core/api.js";
import { storage } from "../core/storage.js";
import {
  rules,
  validateForm,
  attachLiveValidation,
  showFormError,
  initPasswordToggles,
} from "../utils/validators.js";
import { $, param } from "../utils/dom.js";

await initLayout();

// Already logged
if (storage.getUser()) location.replace("/index.html");

// Only allow redirects inside our own site
const next = param("next");
const target =
  next && next.startsWith("/") && !next.startsWith("//") ? next : "/index.html";

// Local accounts .
const ACCOUNTS_KEY = "foodly_accounts";
function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

const form = $("#form");
const submitBtn = $("#submit");
const schema = {
  email: [rules.required, rules.email],
  password: [rules.required],
};

attachLiveValidation(form, schema);
initPasswordToggles(form);

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  showFormError(form, "");
  if (!validateForm(form, schema)) return;

  // Check the account exists before logging in.
  const email = form.email.value.trim().toLowerCase();
  const account = getAccounts().find((a) => a.email === email);
  if (!account) {
    showFormError(form, "No account found with this email. Please register first.");
    return;
  }
  if (account.password !== form.password.value) {
    showFormError(form, "Wrong email or password.");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Logging in...";
  try {
    const { token, user } = await api.login({
      email: form.email.value.trim(),
      password: form.password.value,
    });
    storage.set("token", token);
    storage.setUser({ ...user, name: account.name, email: account.email });
    location.href = target;
  } catch (err) {
    showFormError(form, err.message || "Could not log in. Please try again.");
    submitBtn.disabled = false;
    submitBtn.textContent = "Log in";
  }
});
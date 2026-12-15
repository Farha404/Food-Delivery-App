import { initLayout } from "../core/components.js";
import { api } from "../core/api.js";
import { storage } from "../core/storage.js";
import {
  rules,
  passwordStrength,
  validateForm,
  attachLiveValidation,
  showFormError,
  initPasswordToggles,
} from "../utils/validators.js";
import { $, param } from "../utils/dom.js";

await initLayout();

if (storage.getUser()) location.replace("/index.html");

const next = param("next");
const target =
  next && next.startsWith("/") && !next.startsWith("//") ? next : "/index.html";

// Local accounts.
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
  name: [rules.required, rules.name],
  email: [rules.required, rules.email],
  password: [rules.required, rules.password],
  confirm: [rules.required, rules.matches("password")],
};

attachLiveValidation(form, schema);
initPasswordToggles(form);

// Strength meter under the password field.
const meter = $("#strength");
const meterLabel = $("#strength-label");
form.password.addEventListener("input", () => {
  const { score, label } = passwordStrength(form.password.value);
  meter.dataset.level = score;
  meterLabel.textContent = label;
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  showFormError(form, "");
  if (!validateForm(form, schema)) return;

  const email = form.email.value.trim().toLowerCase();
  const accounts = getAccounts();
  if (accounts.some((a) => a.email === email)) {
    showFormError(form, "This email is already registered. Please log in.");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Creating account...";
  try {
    const { token, user } = await api.register({
      name: form.elements.name.value.trim(),
      email: form.email.value.trim(),
      password: form.password.value,
    });
    accounts.push({
      name: form.elements.name.value.trim(),
      email,
      password: form.password.value,
    });
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    storage.set("token", token);
    storage.setUser(user);
    location.href = target;
  } catch (err) {
    showFormError(
      form,
      err.message || "Could not create the account. Please try again.",
    );
    submitBtn.disabled = false;
    submitBtn.textContent = "Create account";
  }
});
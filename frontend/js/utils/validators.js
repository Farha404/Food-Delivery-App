

export const rules = {
  required: (v) => (String(v).trim() ? "" : "This field is required"),

  name: (v) => {
    const s = v.trim();
    if (s.length < 2) return "Name must be at least 2 characters";
    return /^[\p{L}][\p{L} .'-]*$/u.test(s)
      ? ""
      : "Name can only contain letters and spaces";
  },

  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
      ? ""
      : "Enter a valid email, like name@example.com",

  minLength: (n) => (v) =>
    v.length >= n ? "" : `Use at least ${n} characters`,

  // Strength rule used on the register page.
  password: (v) => {
    if (v.length < 8) return "Use at least 8 characters";
    if (!/[a-z]/.test(v)) return "Add a lowercase letter";
    if (!/[A-Z]/.test(v)) return "Add an uppercase letter";
    if (!/\d/.test(v)) return "Add a number";
    return "";
  },

  // Passwords match
  matches:
    (otherName, message = "Passwords do not match") =>
    (v, form) =>
      v === form.elements[otherName].value ? "" : message,
};

// Returns { score: 0-4, label } for the strength meter.
export function passwordStrength(v) {
  if (!v) return { score: 0, label: "" };
  let score = 0;
  if (v.length >= 8) score++;
  if (/[a-z]/.test(v) && /[A-Z]/.test(v)) score++;
  if (/\d/.test(v)) score++;
  if (/[^A-Za-z0-9]/.test(v) || v.length >= 12) score++;
  return {
    score,
    label: ["Too weak", "Weak", "Fair", "Good", "Strong"][score],
  };
}

function setError(field, message) {
  const wrap = field.closest(".field");
  wrap.classList.toggle("field--error", !!message);
  field.setAttribute("aria-invalid", message ? "true" : "false");
  wrap.querySelector(".field__error").textContent = message;
}

export function validateField(form, name, checks) {
  const field = form.elements[name];
  const message = checks.map((c) => c(field.value, form)).find(Boolean) || "";
  setError(field, message);
  return !message;
}

// Validates every field, focuses the first invalid one.
export function validateForm(form, schema) {
  let firstBad = null;
  for (const [name, checks] of Object.entries(schema)) {
    if (!validateField(form, name, checks) && !firstBad)
      firstBad = form.elements[name];
  }
  if (firstBad) firstBad.focus();
  return !firstBad;
}

// ("Passwords do not match" clears as soon as the passwords match).
export function attachLiveValidation(form, schema) {
  const hasError = (name) =>
    form.elements[name].closest(".field").classList.contains("field--error");
  for (const [name, checks] of Object.entries(schema)) {
    const field = form.elements[name];
    field.addEventListener("blur", () => validateField(form, name, checks));
    field.addEventListener("input", () => {
      for (const [other, otherChecks] of Object.entries(schema)) {
        if (hasError(other)) validateField(form, other, otherChecks);
      }
    });
  }
}


export function showFormError(form, message) {
  const box = form.querySelector(".form__alert");
  box.textContent = message;
  box.hidden = !message;
}

// Show/hide button for every password input.
export function initPasswordToggles(form) {
  form.querySelectorAll(".field__toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.closest(".field__control").querySelector("input");
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });
}

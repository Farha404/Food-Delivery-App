export const rules = {
  required: (v) => (v.trim() ? '' : 'This field is required'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email'),
  password: (v) => (v.length >= 8 ? '' : 'Use at least 8 characters'),
};
export function validateForm(form, schema) {
  let ok = true;
  for (const [name, checks] of Object.entries(schema)) {
    const field = form.elements[name]; const wrap = field.closest('.field');
    const err = checks.map((c) => c(field.value)).find(Boolean) || '';
    wrap.classList.toggle('field--error', !!err);
    wrap.querySelector('.field__error').textContent = err;
    if (err) ok = false;
  }
  return ok;
}

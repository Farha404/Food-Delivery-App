// Manage page: add / edit form (Member 5).
// - Add mode: submit -> api.createRestaurant(data)
// - Edit mode: the Edit button (manage.js) sends "restaurant:edit"; submit -> api.updateRestaurant(id, data)
// - After a successful save we send "restaurants:changed" so manage.js reloads the table.

import { api } from "../core/api.js";
import {
  validateForm,
  attachLiveValidation,
  showFormError,
  restaurantSchema,
} from "../utils/validators.js";

const form = document.querySelector("#restaurant-form");
const saveBtn = document.querySelector("#save-btn");
const cancelBtn = document.querySelector("#cancel-btn, #cancelbtn");

if (form && saveBtn) {
  const addLabel = saveBtn.textContent.trim() || "Add restaurant";
  let editingId = null; // null = add mode, otherwise the id of the restaurant being edited

  if (cancelBtn) cancelBtn.hidden = true;
  attachLiveValidation(form, restaurantSchema);

  // Remove every error message and red border from the form.
  function clearErrors() {
    form.querySelectorAll(".field").forEach((wrap) => {
      wrap.classList.remove("field--error");
      const error = wrap.querySelector(".field__error");
      if (error) error.textContent = "";
      wrap.querySelectorAll("[aria-invalid]").forEach((el) => el.setAttribute("aria-invalid", "false"));
    });
    showFormError(form, "");
  }

  // Go back to "add" mode with an empty form.
  function resetToAddMode() {
    form.reset();
    editingId = null;
    saveBtn.textContent = addLabel;
    if (cancelBtn) cancelBtn.hidden = true;
    clearErrors();
  }

  // Read the form and convert the values to the types the API expects.
  function readForm() {
    const data = {
      name: form.elements.name.value.trim(),
      cuisine: form.elements.cuisine.value.trim(),
      description: form.elements.description.value.trim(),
      rating: Number(form.elements.rating.value),
      etaMin: Number(form.elements.etaMin.value),
      deliveryFee: Number(form.elements.deliveryFee.value),
      isOpen: form.elements.isOpen.checked,
    };
    const image = form.elements.image.value.trim();
    if (image) data.image = image;
    return data;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showFormError(form, "");
    if (!validateForm(form, restaurantSchema)) return;

    const data = readForm();
    saveBtn.disabled = true;
    saveBtn.textContent = "Saving...";
    try {
      if (editingId) await api.updateRestaurant(editingId, data);
      else await api.createRestaurant(data);

      resetToAddMode();
      document.dispatchEvent(new CustomEvent("restaurants:changed"));
    } catch (err) {
      showFormError(form, err.message || "Could not save the restaurant. Please try again.");
      saveBtn.textContent = editingId ? "Save changes" : addLabel;
    } finally {
      saveBtn.disabled = false;
    }
  });

  // The Edit button in the table (manage.js) sends the restaurant in event.detail.
  document.addEventListener("restaurant:edit", (event) => {
    const r = event.detail;
    if (!r) return;
    clearErrors();
    editingId = r.id;

    form.elements.name.value = r.name ?? "";
    form.elements.cuisine.value = r.cuisine ?? "";
    form.elements.description.value = r.description ?? "";
    form.elements.rating.value = r.rating ?? "";
    form.elements.etaMin.value = r.etaMin ?? "";
    form.elements.deliveryFee.value = r.deliveryFee ?? "";
    form.elements.image.value = r.image ?? "";
    form.elements.isOpen.checked = r.isOpen !== false;

    saveBtn.textContent = "Save changes";
    if (cancelBtn) cancelBtn.hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    form.elements.name.focus();
  });

  if (cancelBtn) cancelBtn.addEventListener("click", resetToAddMode);
}
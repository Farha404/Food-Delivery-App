export function initAccordion() {
  const section = document.getElementById("accordion");
  if (!section) return;

  const OPEN_INDEX = 3; // Figma: the last question is open by default

  const accordionItems = [
    {
      title: "What makes Foodly special?",
      content: "We bring together quality food, trusted restaurants, and a smooth ordering experience."
    },
    {
      title: "Are the ingredients fresh?",
      content: "We work with restaurants that care about ingredient quality and freshly prepared meals."
    },
    {
      title: "Do you offer delivery?",
      content: "Yes! You can order your favorite meals and have them delivered to your doorstep."
    },
    {
      title: "How can I place an order?",
      content: "Browse our restaurants, choose your favorite dishes, add them to your cart, and complete your order."
    }
  ];

  section.innerHTML = `
    <div class="accordion-section">

      <div class="accordion-image">
        <img class="accordion-photo" src="/assets/images/image_6.jpg" alt="Delicious food prepared with care">
        <img class="accordion-award" src="/assets/icons/award.svg" alt="" aria-hidden="true">
      </div>

      <div class="accordion-content">
        <span class="accordion-label">Why Choose Us</span>
        <h2 class="accordion-heading">Unmatched Quality, Taste, and Service</h2>

        <div class="accordion-list">
          ${accordionItems.map((item, index) => `
            <div class="accordion-item">
              <button class="accordion-question" type="button"
                      aria-expanded="${index === OPEN_INDEX}"
                      aria-controls="accordion-panel-${index}"
                      data-accordion-button>
                <span class="accordion-question-text">${item.title}</span>
                <span class="accordion-arrow" aria-hidden="true"></span>
              </button>
              <div class="accordion-answer" id="accordion-panel-${index}" ${index !== OPEN_INDEX ? "hidden" : ""}>
                <p>${item.content}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

    </div>
  `;

  const buttons = section.querySelectorAll("[data-accordion-button]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const answer = button.closest(".accordion-item").querySelector(".accordion-answer");
      const wasOpen = button.getAttribute("aria-expanded") === "true";

      buttons.forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        other.closest(".accordion-item").querySelector(".accordion-answer").hidden = true;
      });

      if (!wasOpen) {
        button.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
}
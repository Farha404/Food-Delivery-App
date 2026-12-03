export function initAccordion() {
    const section = document.getElementById("accordion");

    if (!section) return;

    // Section content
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

    // HTML
    section.innerHTML = `
        <div class="accordion-section">

            <div class="accordion-image">
                <img
                    src="/assets/images/image_1.jpg"
                    alt="Delicious food prepared with care"
                >
            </div>

            <div class="accordion-content">

                <span class="accordion-label">Why Choose Us</span>

                <h2 class="accordion-heading">
                    Unmatched Quality, Taste, and Service
                </h2>

                <div class="accordion-list">

                    ${accordionItems.map((item, index) => `
                        <div class="accordion-item">

                            <button
                                class="accordion-question"
                                type="button"
                                aria-expanded="${index === 3}"
                                aria-controls="accordion-panel-${index}"
                                data-accordion-button
                            >
                                <span>${item.title}</span>

                                <span class="accordion-arrow" aria-hidden="true"></span>
                            </button>

                            <div
                                class="accordion-answer"
                                id="accordion-panel-${index}"
                                ${index !== 3 ? "hidden" : ""}
                            >
                                <p>${item.content}</p>
                            </div>

                        </div>
                    `).join("")}

                </div>

            </div>

        </div>
    `;

    // Accordion interaction
    const buttons = section.querySelectorAll("[data-accordion-button]");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {

            const currentItem = button.closest(".accordion-item");
            const currentAnswer = currentItem.querySelector(".accordion-answer");

            const isAlreadyOpen = button.getAttribute("aria-expanded") === "true";

            // Close all items
            buttons.forEach((otherButton) => {
                otherButton.setAttribute("aria-expanded", "false");

                const otherItem = otherButton.closest(".accordion-item");
                otherItem.querySelector(".accordion-answer").hidden = true;
            });

            // Open clicked item if it was closed
            if (!isAlreadyOpen) {
                button.setAttribute("aria-expanded", "true");
                currentAnswer.hidden = false;
            }
        });
    });
}

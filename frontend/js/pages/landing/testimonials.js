
export function initTestimonials() {
    const section = document.getElementById("testimonials");

    if (!section) return;

    section.innerHTML = `
        <div class="testimonials-container">

            <p class="testimonials-label">TESTIMONIALS</p>

            <h2 class="testimonials-title">
                What Our Customers Say
            </h2>

            <div class="testimonials-slider">

                <div class="testimonials-track">

                    <!-- Farah Card -->
                    <div class="testimonial-card">
                        <div class="testimonial-user">
                            <div class="testimonial-avatar">F</div>
                            <div>
                                <h3>Farah</h3>
                                <p>Foodly Customer</p>
                            </div>
                        </div>

                        <div class="testimonial-rating-row">
                            <div class="testimonial-stars">★★★★★</div>
                            <span class="testimonial-date">2 days ago</span>
                        </div>

                        <p class="testimonial-text">
                            Amazing food and excellent service!
                            Everything arrived fresh and delicious.
                            I'll definitely order again.
                        </p>
                    </div>

                    <!-- Yasmin Card -->
                    <div class="testimonial-card">
                        <div class="testimonial-user">
                            <div class="testimonial-avatar">Y</div>
                            <div>
                                <h3>Yasmin</h3>
                                <p>Foodly Customer</p>
                            </div>
                        </div>

                        <div class="testimonial-rating-row">
                            <div class="testimonial-stars">★★★★★</div>
                            <span class="testimonial-date">1 week ago</span>
                        </div>

                        <p class="testimonial-text">
                            Great variety of restaurants and a very
                            smooth ordering experience.
                            Foodly makes ordering so easy!
                        </p>
                    </div>

                    <!-- Mariam Card -->
                    <div class="testimonial-card">
                        <div class="testimonial-user">
                            <div class="testimonial-avatar">M</div>
                            <div>
                                <h3>Mariam</h3>
                                <p>Foodly Customer</p>
                            </div>
                        </div>

                        <div class="testimonial-rating-row">
                            <div class="testimonial-stars">★★★★★</div>
                            <span class="testimonial-date">3 days ago</span>
                        </div>

                        <p class="testimonial-text">
                            Foodly made ordering my favorite meals
                            so simple and convenient. I love it!
                        </p>
                    </div>

                </div>
            </div>

            <div class="testimonials-dots">
                <span class="active"></span>
                <span></span>
                <span></span>
            </div>

            <div class="testimonials-controls">
                <button class="testimonial-prev"
                    aria-label="Previous reviews">‹</button>

                <button class="testimonial-next"
                    aria-label="Next reviews">›</button>
            </div>

        </div>
    `;

    const track = section.querySelector(".testimonials-track");

    const cards = [...track.querySelectorAll(".testimonial-card")];

    const dots = [...section.querySelectorAll(".testimonials-dots span")];

    const prev = section.querySelector(".testimonial-prev");
    const next = section.querySelector(".testimonial-next");

    let current = 0;

    function updateSlider() {
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = 24;

        track.style.transform =
            `translateX(-${current * (cardWidth + gap)}px)`;

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === current);
        });
    }

    prev.addEventListener("click", () => {
        current = (current - 1 + cards.length) % cards.length;
        updateSlider();
    });

    next.addEventListener("click", () => {
        current = (current + 1) % cards.length;
        updateSlider();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            current = index;
            updateSlider();
        });
    });

    updateSlider();

    window.addEventListener("resize", updateSlider);
}




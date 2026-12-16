const REVIEWS = [
  { name: "Farah",  avatar: "avatar-1", text: "Amazing food and excellent service! Everything arrived fresh and delicious. I'll definitely order again." },
  { name: "Yasmin", avatar: "avatar-2", text: "Great variety of restaurants and a very smooth ordering experience. Foodly makes ordering so easy!" },
  { name: "Mariam", avatar: "avatar-1", text: "Foodly made ordering my favorite meals so simple and convenient. I love it!" },
  { name: "Sara",   avatar: "avatar-2", text: "Fast delivery and the food was still hot when it arrived. Highly recommended." },
  { name: "Nour",   avatar: "avatar-1", text: "Easy to use, lots of choices and great offers. My go-to app for dinner." }
];

function cardTemplate(r) {
  const dir = "/assets/images/testimonials";
  return `
    <article class="testimonial-card">
      <div class="testimonial-avatar" role="img" aria-label="${r.name}"
           style="--avatar-light:url('${dir}/${r.avatar}-light.png'); --avatar-dark:url('${dir}/${r.avatar}-dark.png')"></div>
      <div class="testimonial-info">
        <h3 class="testimonial-name">${r.name}</h3>
        <p class="testimonial-meta"><span>Local Guide</span><strong>27 reviews</strong></p>
        <div class="testimonial-rating">
          <span class="testimonial-stars" role="img" aria-label="5 out of 5 stars"></span>
          <span class="testimonial-date">6 months ago</span>
        </div>
      </div>
      <p class="testimonial-text">${r.text}</p>
      <span class="testimonial-badge"><img src="/assets/icons/testimonials/google-g.svg" alt="Google"></span>
    </article>`;
}

export function initTestimonials() {
  const section = document.getElementById("testimonials");
  if (!section) return;

  section.innerHTML = `
    <div class="testimonials-container">
      <p class="testimonials-label">Testimonials</p>
      <h2 class="testimonials-title">What Our Clients Say</h2>

      <div class="testimonials-controls">
        <button class="testimonial-prev" aria-label="Previous reviews"></button>
        <button class="testimonial-next" aria-label="Next reviews"></button>
      </div>

      <div class="testimonials-slider">
        <div class="testimonials-track">${REVIEWS.map(cardTemplate).join("")}</div>
      </div>

      <div class="testimonial-dots"></div>
    </div>`;

  const track = section.querySelector(".testimonials-track");
  const cards = [...track.children];
  const dotsBox = section.querySelector(".testimonial-dots");
  const visible = 2;
  const positions = Math.max(cards.length - visible + 1, 1);
  let current = 0;

  dotsBox.innerHTML = Array.from({ length: positions }, () => "<span></span>").join("");
  const dots = [...dotsBox.children];

  function updateSlider() {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = cards[0].getBoundingClientRect().width + gap;
    track.style.transform = `translateX(-${current * step}px)`;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  }

  section.querySelector(".testimonial-prev").addEventListener("click", () => {
    current = (current - 1 + positions) % positions;
    updateSlider();
  });
  section.querySelector(".testimonial-next").addEventListener("click", () => {
    current = (current + 1) % positions;
    updateSlider();
  });
  dots.forEach((dot, i) => dot.addEventListener("click", () => {
    current = i;
    updateSlider();
  }));

  updateSlider();
  window.addEventListener("resize", updateSlider);
}
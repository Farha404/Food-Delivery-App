// "Explore Our Exclusive Service" slider.
// The HTML lives in index.html (inside <section id="explore">).
// This file only adds the behavior: centering the active slide,
// the arrows, the dots, and clicking a side preview.

export function initExplore() {
  const section = document.getElementById('explore');
  if (!section) return;

  const viewport = section.querySelector('.explore__viewport');
  const track = section.querySelector('.explore__track');
  const slides = Array.from(section.querySelectorAll('.explore__slide'));
  const prevBtn = section.querySelector('.explore__arrow--prev');
  const nextBtn = section.querySelector('.explore__arrow--next');
  const dotsBox = section.querySelector('.explore__dots');
  if (!viewport || !track || slides.length === 0) return;

  let current = 0;

  // One dot per slide
  const dots = slides.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'explore__dot';
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsBox.appendChild(dot);
    return dot;
  });

  function render() {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const slideWidth = slides[0].offsetWidth;
    // Move the track so the active slide sits in the middle of the viewport
    const offset = (viewport.clientWidth - slideWidth) / 2 - current * (slideWidth + gap);
    track.style.transform = `translateX(${offset}px)`;

    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === slides.length - 1;
  }

  function goTo(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    render();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
  slides.forEach((slide, i) => slide.addEventListener('click', () => goTo(i)));
  window.addEventListener('resize', render);

  render();
}
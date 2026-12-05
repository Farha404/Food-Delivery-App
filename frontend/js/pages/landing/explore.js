// "Explore" slider. The HTML lives in index.html (inside <section id="explore">).
// Each slide is in one of 3 slots: previous (left), active (middle), next (right).
// Click a side preview, or press the left/right arrow keys, to move.

export function initExplore() {
  const section = document.getElementById('explore');
  if (!section) return;

  const stage = section.querySelector('.explore__stage');
  const slides = Array.from(section.querySelectorAll('.explore__slide'));
  const nameEl = section.querySelector('.explore__name');
  const thumb = section.querySelector('.explore__thumb');
  if (!stage || slides.length < 2) return;

  const n = slides.length;
  const THUMB_START = 304; // thumb position (px) in the Figma, for the first active slide
  const THUMB_STEP = 45;   // how far the thumb moves per slide
  let current = Math.min(1, n - 1);

  function render() {
    slides.forEach((slide, i) => {
      const rel = (i - current + n) % n;
      slide.classList.remove('is-active', 'is-next', 'is-prev', 'is-hidden');
      if (rel === 0) slide.classList.add('is-active');
      else if (rel === 1) slide.classList.add('is-next');
      else if (rel === n - 1) slide.classList.add('is-prev');
      else slide.classList.add('is-hidden');
    });
    nameEl.textContent = slides[current].dataset.title || '';
    thumb.style.left = `${THUMB_START + (current - 1) * THUMB_STEP}px`;
  }

  function goTo(index) {
    current = (index + n) % n;
    render();
  }

  slides.forEach((slide, i) => {
    slide.addEventListener('click', () => {
      if (slide.classList.contains('is-next') || slide.classList.contains('is-prev')) goTo(i);
    });
  });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') goTo(current + 1);
    if (event.key === 'ArrowLeft') goTo(current - 1);
  });

  render();
}
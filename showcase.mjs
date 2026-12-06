const carousel = document.querySelector('[data-carousel]');

if (carousel) {
  const controls = carousel.querySelector('[data-carousel-controls]');
  const slides = Array.from(carousel.querySelectorAll('[data-slide]'));
  const dots = Array.from(carousel.querySelectorAll('[data-dot]'));
  const status = carousel.querySelector('[data-slide-status]');
  let current = 0;

  function show(index, moveFocus = false) {
    const next = (index + slides.length) % slides.length;
    if (next !== current) {
      slides[current].hidden = true;
      dots[current].removeAttribute('aria-current');
      dots[current].tabIndex = -1;

      current = next;
      slides[current].querySelector('img').loading = 'eager';
      slides[current].hidden = false;
      dots[current].setAttribute('aria-current', 'true');
      dots[current].tabIndex = 0;
      if (!moveFocus) {
        status.textContent = dots[current].getAttribute('aria-label');
      }
    }

    if (moveFocus) {
      status.textContent = '';
      dots[current].focus({ preventScroll: true });
    }
  }

  carousel.querySelector('[data-previous]').addEventListener('click', () => show(current - 1));
  carousel.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => {
    show(index, document.activeElement === dot);
  }));

  carousel.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const onDot = dots.includes(event.target);
    if (event.target.closest('.slide')) return;

    const destination = {
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: onDot ? 0 : undefined,
      End: onDot ? slides.length - 1 : undefined,
    }[event.key];

    if (destination !== undefined) {
      event.preventDefault();
      show(destination, onDot);
    }
  });

  controls.hidden = false;
}

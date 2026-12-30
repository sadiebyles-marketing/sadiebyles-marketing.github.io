{
  const nav = document.querySelector('.nav'), burger = document.querySelector('.burger');
  const toggle = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  document.querySelector('.menu').addEventListener('click', () => toggle(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

  // Hero: hold each photo 4.5 s, dissolve over 1.8 s. Later photos load after the page does.
  const slides = [...document.querySelectorAll('.slide')];
  if (slides.length > 1 && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    addEventListener('load', () => {
      slides.forEach(s => s.querySelectorAll('[data-src],[data-srcset]').forEach(n => {
        if (n.dataset.srcset) n.srcset = n.dataset.srcset;
        if (n.dataset.src) n.src = n.dataset.src;
      }));
      let i = 0;
      setInterval(() => {
        const next = (i + 1) % slides.length, img = slides[next].querySelector('img');
        if (document.hidden || !img.complete || !img.naturalWidth) return;
        slides[i].classList.remove('on');
        slides[next].classList.add('on');
        i = next;
      }, 6300);
    });
  }
}

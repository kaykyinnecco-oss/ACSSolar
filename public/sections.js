const find = (selector, parent = document) => parent.querySelector(selector);
const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function initSimulator() {
  const section = find('#simulador');
  if (!section) return;
  const number = find('#conta-valor', section);
  const slider = find('#conta-faixa', section);
  const link = find('#sim-cta', section);
  const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  let interacted = false;

  function calculate(value) {
    const saving = Math.max(0, value - Number(section.dataset.reserve)) * Number(section.dataset.rate);
    find('#mensal', section).textContent = money.format(saving);
    find('#anual', section).textContent = money.format(saving * 12);
    find('#atual', section).textContent = money.format(value);
    find('#residual', section).textContent = money.format(value - saving);
    find('#sim-bar', section).style.transform = 'scaleX(' + (value - saving) / value + ')';
    const destination = new URL(section.dataset.whatsapp);
    destination.searchParams.set('text', 'Olá! Usei o simulador da ACS Solar. Minha conta média mensal é de ' + money.format(value) + ' e gostaria de uma simulação personalizada.');
    link.href = destination.toString();
    link.removeAttribute('aria-disabled');
    if (!interacted) {
      document.dispatchEvent(new Event('acs:simulator'));
      interacted = true;
    }
  }
  slider.addEventListener('input', () => {
    number.value = slider.value;
    calculate(slider.valueAsNumber);
  });
  number.addEventListener('input', () => {
    if (number.validity.valid) {
      slider.value = number.value;
      calculate(number.valueAsNumber);
      return;
    }
    for (const id of ['mensal','anual','atual','residual']) find('#' + id, section).textContent = '—';
    find('#sim-bar', section).style.transform = 'scaleX(0)';
    link.removeAttribute('href');
    link.setAttribute('aria-disabled', 'true');
  });
  number.addEventListener('blur', () => { if (!number.validity.valid) number.reportValidity(); });
}

function initFilms() {
  const players = all('.film-screen video');
  for (const player of players) {
    const button = find('.play-film', player.parentElement);
    player.parentElement.classList.add('film-ready');
    button.addEventListener('click', async () => {
      try {
        await player.play();
        player.focus();
      } catch {
        // Os controles nativos permitem tentar a reprodução novamente.
        button.hidden = true;
        player.focus();
      }
    });
    player.addEventListener('play', () => {
      button.hidden = true;
      for (const other of players) if (other !== player && !other.paused) other.pause();
    });
    player.addEventListener('ended', () => { button.hidden = false; });
  }
}

function initGallery() {
  const dialog = find('.project-dialog');
  if (!dialog) return;
  const photos = JSON.parse(find('#photo-list').textContent);
  const currentPhoto = find('.lightbox-image img', dialog);
  let index = 0;
  let opener;
  let priorOverflow = '';
  function showPhoto(target) {
    index = (target + photos.length) % photos.length;
    const photo = photos[index];
    currentPhoto.src = photo.src;
    currentPhoto.alt = photo.alt;
    find('.lightbox-control p', dialog).textContent = photo.title;
    find('.lightbox-index', dialog).textContent = 'Fotografia ' + (index + 1) + ' de ' + photos.length;
  }
  for (const trigger of all('[data-open-project], [data-open-photo]')) {
    trigger.addEventListener('click', () => {
      const target = trigger.hasAttribute('data-open-photo')
        ? photos.findIndex(photo => String(photo.id) === trigger.dataset.openPhoto)
        : Number(trigger.dataset.openProject);
      if (target < 0 || target >= photos.length) return;
      opener = trigger;
      showPhoto(target);
      priorOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      find('[data-close-gallery]', dialog).focus();
    });
  }
  find('[data-close-gallery]', dialog).addEventListener('click', () => dialog.close());
  find('[data-prev-photo]', dialog).addEventListener('click', () => showPhoto(index - 1));
  find('[data-next-photo]', dialog).addEventListener('click', () => showPhoto(index + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = priorOverflow;
    opener?.focus({ preventScroll:true });
  });
  let start;
  currentPhoto.addEventListener('pointerdown', event => { start = [event.clientX, event.clientY]; });
  currentPhoto.addEventListener('pointercancel', () => { start = null; });
  currentPhoto.addEventListener('pointerup', event => {
    if (!start) return;
    const dx = event.clientX - start[0];
    const dy = event.clientY - start[1];
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) showPhoto(index + (dx < 0 ? 1 : -1));
    start = null;
  });
  const track = find('.portfolio-grid');
  const slides = all('.project-tile', track);
  const dots = all('[data-slide]');
  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }));
  let pending = false;
  track.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      const atEnd = track.scrollLeft > 0 && track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      const i = atEnd ? slides.length - 1 : slides.reduce((best, cell, n) => {
        const x = slides[0].offsetLeft + track.scrollLeft;
        return Math.abs(cell.offsetLeft - x) < Math.abs(slides[best].offsetLeft - x) ? n : best;
      }, 0);
      dots.forEach((dot, n) => {
        if (n === i) dot.setAttribute('aria-current','true');
        else dot.removeAttribute('aria-current');
      });
      pending = false;
    });
  }, { passive:true });
}

function initMotion() {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('sec-revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  all('.steps li').forEach((item,i) => item.style.setProperty('--step-index',String(i)));
  for (const element of all('.acs-section h2,.steps li,.map-panel svg')) observer.observe(element);
}

initSimulator();
initFilms();
initGallery();
initMotion();

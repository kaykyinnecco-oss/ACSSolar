import { record } from './tracking-config.js';

const brandStrip = document.querySelector('.cv-brands');
if (brandStrip) {
  const button = /** @type {HTMLButtonElement} */ (brandStrip.querySelector('.cv-motion'));
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  function applyMotion() {
    const animated = !preference.matches;
    brandStrip.classList.toggle('is-animated', animated);
    brandStrip.classList.toggle('is-paused', paused);
    button.hidden = !animated;
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? 'Retomar animação dos fabricantes' : 'Pausar animação dos fabricantes');
  }
  button.addEventListener('click', () => { paused = !paused; applyMotion(); });
  preference.addEventListener('change', applyMotion);
  applyMotion();
}

const form = document.querySelector('#form-orcamento');
if (form instanceof HTMLFormElement) {
  const name = /** @type {HTMLInputElement} */ (form.elements.namedItem('nome'));
  const city = /** @type {HTMLInputElement} */ (form.elements.namedItem('cidade'));
  const phone = /** @type {HTMLInputElement} */ (form.elements.namedItem('telefone'));
  const submit = /** @type {HTMLButtonElement} */ (form.querySelector('button[type="submit"]'));

  function formatPhone() {
    const value = phone.value;
    let digits = value.replace(/\D/g, '');
    const international = digits.startsWith('55') && (value.trim().startsWith('+55') || digits.length > 11);
    if (international) digits = digits.slice(2);
    const national = digits.slice(0, 11);
    const prefix = national.slice(0, 2);
    const number = national.slice(2);
    const split = number.length > 8 ? 5 : 4;
    const formatted = prefix ? '(' + prefix + (prefix.length === 2 ? ') ' : '') +
      number.slice(0, split) + (number.length > split ? '-' : '') + number.slice(split) : '';

    // Preserve the cursor's digit position when editing inside the number.
    const oldCursor = phone.selectionStart ?? value.length;
    const beforeCursor = Math.max(0, value.slice(0, oldCursor).replace(/\D/g, '').length - (international ? 2 : 0));
    if (formatted !== value) {
      phone.value = formatted;
      if (oldCursor < value.length && beforeCursor > 0) {
        let cursor = 0;
        let seen = 0;
        while (cursor < formatted.length && seen < beforeCursor) {
          if (/\d/.test(formatted[cursor])) seen++;
          cursor++;
        }
        phone.setSelectionRange(cursor, cursor);
      }
    }
    phone.setCustomValidity(national && !/^[1-9][1-9]\d{8,9}$/.test(national) ? 'Informe o DDD e o número do WhatsApp.' : '');
  }

  // The editable "(DD) " suffix would otherwise be reinserted on every backspace.
  phone.addEventListener('beforeinput', (event) => {
    if (event.inputType === 'deleteContentBackward' && phone.selectionStart === phone.selectionEnd &&
        phone.selectionEnd === phone.value.length && /^\(\d{2}\) $/.test(phone.value)) {
      event.preventDefault();
      phone.value = phone.value.slice(0, 2);
      formatPhone();
    }
  });
  phone.addEventListener('input', formatPhone);
  function validateText(input) {
    input.setCustomValidity(input.value && input.value.trim().length < 2 ? 'Informe pelo menos dois caracteres.' : '');
  }
  for (const input of [name, city]) input.addEventListener('input', () => validateText(input));
  form.addEventListener('input', () => record('form_start'), { once: true });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formatPhone();
    validateText(name);
    validateText(city);
    if (!form.reportValidity()) return;
    record('form_validated');
    const message = [
      'Olá! Conheci a ACS Solar pelo site e gostaria de solicitar um orçamento de energia solar.',
      'Nome: ' + name.value.trim(), 'WhatsApp: ' + phone.value,
      'Cidade: ' + city.value.trim(), 'Valor médio da conta de energia: ' + /** @type {HTMLSelectElement} */ (form.elements.namedItem('conta')).value,
      'Tipo de imóvel: ' + /** @type {HTMLSelectElement} */ (form.elements.namedItem('imovel')).value,
      'Gostaria de conhecer as opções disponíveis para meu projeto.',
    ].join('\n\n');
    const destination = new URL('https://wa.me/' + form.dataset.phone);
    destination.searchParams.set('text', message);
    record('form_forwarded');
    window.location.assign(destination.href);
  });
  submit.disabled = false;
}

document.querySelectorAll('[data-cv-year]').forEach((node) => { node.textContent = String(new Date().getFullYear()); });
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const link = /** @type {HTMLAnchorElement | null} */ (event.target.closest('a[href]'));
  if (link?.hostname === 'wa.me') record('whatsapp_click');
  if (link?.protocol === 'tel:') record('phone_click');
});
document.addEventListener('acs:simulator', () => record('simulator_interaction'));
record('page_view');



const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const dialog = document.querySelector('#personalize-dialog');
const form = document.querySelector('#personalize-form');
const recipient = document.querySelector('#recipient');
const giftType = document.querySelector('#gift-type');
const toast = document.querySelector('.toast');
let toastTimeout;

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-personalize]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.gift) giftType.value = button.dataset.gift;
    dialog.showModal();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = recipient.value.trim();
  if (!name) {
    recipient.setCustomValidity('Escribe un nombre para la tarjeta.');
    recipient.reportValidity();
    return;
  }
  document.querySelector('#gift-label').textContent = name;
  dialog.close();
  document.querySelector('#inicio').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  toast.textContent = `Tu tarjeta para ${name} ya está en el regalo de la portada.`;
  toast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.hidden = true; }, 5000);
});

recipient.addEventListener('input', () => recipient.setCustomValidity(''));

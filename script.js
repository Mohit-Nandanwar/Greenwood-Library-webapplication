const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  });
});

const joinDialog = document.querySelector('.join-dialog');
const planSelect = document.querySelector('#member-plan');
document.querySelectorAll('.join-trigger').forEach((button) => {
  button.addEventListener('click', () => {
    const match = button.textContent.match(/Choose (Basic|Student|Family)/i);
    if (match && planSelect) {
      planSelect.value = match[1][0].toUpperCase() + match[1].slice(1).toLowerCase();
    }
    joinDialog?.showModal();
    document.querySelector('#member-name')?.focus();
  });
});

document.querySelector('.dialog-close')?.addEventListener('click', () => joinDialog?.close());
joinDialog?.addEventListener('click', (event) => {
  if (event.target === joinDialog) joinDialog.close();
});

document.querySelector('#join-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim().split(/\s+/)[0] || 'friend';
  const message = form.querySelector('.form-message');
  message.textContent = `Thanks, ${name}! This demo form is ready to connect to the library's membership inbox.`;
  form.reset();
});

// Fallback for the event image address in case the source is unavailable.
const eventImages = document.querySelectorAll('.event-image img');
eventImages.forEach((image) => {
  image.addEventListener('error', () => {
    if (image.src.includes('PK6tWcyWB5W4eoLsyywWEE.jpg')) {
      image.src = 'https://files.manuscdn.com/search-media/310519664020418087/PK6tWcyWB5W4eoLsyywWEE/MoCxoAwngQNu2PMqWDrehF.jpg';
    }
  });
});

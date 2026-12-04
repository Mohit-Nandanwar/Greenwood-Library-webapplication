const menuButton = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#primary-nav');

function closeNavigation() {
  navigation?.classList.add('hidden');
  navigation?.classList.remove('flex');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
}

menuButton?.addEventListener('click', () => {
  const isOpen = navigation?.classList.contains('hidden') ?? false;
  if (isOpen) {
    navigation?.classList.remove('hidden');
    navigation?.classList.add('flex');
  } else {
    closeNavigation();
  }
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavigation);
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

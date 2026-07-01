const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

if (toggle && navList) {
  toggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
    });
  });
}

const filterButtons = document.querySelectorAll('[data-filter]');
const menuCards = document.querySelectorAll('[data-category]');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');

    menuCards.forEach(card => {
      const shouldShow = selected === 'all' || card.dataset.category === selected;
      card.classList.toggle('hidden', !shouldShow);
    });
  });
});

const contactForm = document.querySelector('#contact-form');
const formMessage = document.querySelector('#form-message');

contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  const name = contactForm.querySelector('#name')?.value.trim() || 'there';
  formMessage.textContent = `Thanks, ${name}! Your message has been received. We will get back to you soon.`;
  formMessage.classList.add('show');
  contactForm.reset();
});

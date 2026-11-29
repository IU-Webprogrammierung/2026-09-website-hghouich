
loadComponent(`header`, `components/header.html`).then(() => {
  const navLinks = document.querySelectorAll('.global-navigation a');
  navLinks.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add('active');

    }
  });

  // Hamburger-Menü
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('mobile-close');

  hamburger?.addEventListener('click', () => {
    document.querySelectorAll('.modal-overlay:not([hidden])').forEach(modal => {
      modal.setAttribute('hidden', '');
    });
    mobileMenu.classList.add('open');
  });

  closeBtn?.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });

  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
});


loadComponent(`footer`, `components/footer.html`);


async function loadComponent(selector, path) {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error('nicht gefunden');
    const html = await response.text();
    document.querySelector(selector).innerHTML = html;
  } catch (error) {
    console.error(`Fehler beim Laden: ${path}`, error);
  }
}


// submit button 

const form = document.querySelector('.page-contact form');

if (form) {
  const submitBtn = form.querySelector('button[type="submit"]');

  const checkForm = () => {
    submitBtn.disabled = !form.checkValidity();
  };

  form.addEventListener('input', checkForm);
  form.addEventListener('change', checkForm);
  checkForm();
}


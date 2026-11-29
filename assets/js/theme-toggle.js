// theme toggle (light / dark)

const root = document.documentElement;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  root.dataset.theme = 'dark';
}

document.addEventListener('click', (event) => {
  if (!event.target.closest('#theme-toggle, #theme-toggle-mobile')) return;

  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});
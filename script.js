const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-button]');
const navLinks = document.querySelectorAll('.nav a');
const setHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
setHeader();
window.addEventListener('scroll', setHeader, { passive: true });
menuButton?.addEventListener('click', () => {
  const open = header.classList.toggle('nav-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
});
navLinks.forEach((link) => link.addEventListener('click', () => {
  header.classList.remove('nav-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

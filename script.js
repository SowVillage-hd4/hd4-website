const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-button]');
const sections = [...document.querySelectorAll('[data-section]')];
const pageDots = [...document.querySelectorAll('.page-nav a')];
const topLinks = [...document.querySelectorAll('.topnav a')];
const setScrolled = () => header.classList.toggle('scrolled', window.scrollY > 30);
setScrolled();
window.addEventListener('scroll', setScrolled, { passive: true });
menuButton?.addEventListener('click', () => {
  const open = header.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
});
const activate = (id) => {
  pageDots.forEach((item) => item.classList.toggle('active', item.getAttribute('href') === `#${id}`));
  topLinks.forEach((item) => item.classList.toggle('active', item.getAttribute('href') === `#${id}`));
};
const observer = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (visible) activate(visible.target.dataset.section);
}, { threshold: [0.35, 0.6] });
sections.forEach((section) => observer.observe(section));
[...pageDots, ...topLinks].forEach((link) => link.addEventListener('click', () => {
  header.classList.remove('menu-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

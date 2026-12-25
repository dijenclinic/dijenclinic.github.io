const menu = document.querySelector('nav');
const toggle = document.querySelector('.toggle');
const dialog = document.querySelector('dialog');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
document.addEventListener('click', event => {
  setMenu(toggle.contains(event.target) && !menu.classList.contains('open'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});
document.querySelectorAll('.book').forEach(link => link.addEventListener('click', event => {
  if (!dialog.showModal) return;
  event.preventDefault();
  dialog.showModal();
}));
dialog.querySelector('button').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target === dialog && !dialog.matches(':hover')) dialog.close();
});
const links = Array.from(menu.querySelectorAll('a'));
function highlight() {
  const active = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
    ? links.at(-1)
    : links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 120).pop();
  links.forEach(link => {
    if (link === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();

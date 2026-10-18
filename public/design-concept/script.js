const menu = document.querySelector('.mobile-menu');
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
document.addEventListener('pointerdown', event => { if (!menu.contains(event.target)) menu.open = false; });
menu.addEventListener('focusout', event => { if (!menu.contains(event.relatedTarget)) menu.open = false; });

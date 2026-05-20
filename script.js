const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');
const menuOverlay = document.getElementById('menuOverlay');

menuToggle.addEventListener('click', () => {
  menuOverlay.classList.add('active');
});

closeMenu.addEventListener('click', () => {
  menuOverlay.classList.remove('active');
});

document.querySelectorAll('.menu-link').forEach(link => {

  link.addEventListener('click', () => {
    menuOverlay.classList.remove('active');
  });

});
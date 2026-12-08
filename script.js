const menuButton = document.querySelector('.menu-button');
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.overlay');

function closeMenu() {
  sidebar.classList.remove('open');
  overlay.classList.remove('open');
}

menuButton?.addEventListener('click', () => {
  sidebar.classList.add('open');
  overlay.classList.add('open');
});
overlay?.addEventListener('click', closeMenu);

for (const button of document.querySelectorAll('.nav-item[data-section]')) {
  button.addEventListener('click', () => {
    document.querySelector('.nav-item.active')?.classList.remove('active');
    button.classList.add('active');
    closeMenu();
  });
}

for (const button of document.querySelectorAll('.continue-button')) {
  button.addEventListener('click', () => {
    const title = button.closest('.course-card').querySelector('h3').textContent;
    const original = button.innerHTML;
    button.innerHTML = 'Opening…';
    setTimeout(() => { button.innerHTML = original; }, 900);
    console.log(`Opening course: ${title}`);
  });
}

// Menu toggle for all pages
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

if(menuBtn){
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}
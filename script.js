const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const words = ['Data Analyst', 'Problem Solver', 'Curious Learner'];
let wordIndex = 0;
const role = document.getElementById('role-word');
setInterval(() => {
  wordIndex = (wordIndex + 1) % words.length;
  role.textContent = words[wordIndex];
}, 2600);

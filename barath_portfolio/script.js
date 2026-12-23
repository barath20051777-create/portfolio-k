document.documentElement.classList.add('js');
const menu = document.getElementById('menu'), nav = document.getElementById('nav');
const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') toggle(false); });
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); seen.unobserve(e.target); }
  }));
  items.forEach(s => seen.observe(s));
} else items.forEach(s => s.classList.add('show'));

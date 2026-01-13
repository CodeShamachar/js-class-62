let loveMe = document.querySelector('.loveMe');
let times = document.querySelector('#times');

let lastClick = 0;
let count = 0;

loveMe.addEventListener('click', (e) => {
  let now = Date.now();

  if (now - lastClick < 800) {
    addHeart(e);
    lastClick = 0;
  } else {
    lastClick = now;
  }
});

function addHeart(e) {
  let heart = document.createElement('i');
  heart.className = 'fas fa-heart';

  let rect = loveMe.getBoundingClientRect();

  heart.style.left = `${e.clientX - rect.left}px`;
  heart.style.top = `${e.clientY - rect.top}px`;

  loveMe.appendChild(heart);
  times.textContent = ++count;

  setTimeout(() => heart.remove(), 2000);
}

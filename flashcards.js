const card = document.getElementById('card');
const next = document.getElementById('next');
const prev = document.getElementById('prev');

let flipped = false;

card.addEventListener('click', () => {
  card.classList.toggle('flip');
  flipped = !flipped;
});


prev.addEventListener('click', () => {
  window.location.href = 'kao.html'; // previous page
});
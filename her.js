const slides = document.querySelectorAll('.slide');
let current = 0;

// Show slide
function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

// Next & Prev
document.querySelector('.next').addEventListener('click', () => {
  current++;
  if (current >= slides.length) current = 0;
  showSlide(current);
});

document.querySelector('.prev').addEventListener('click', () => {
  current--;
  if (current < 0) current = slides.length - 1;
  showSlide(current);
});

// Auto-slide every 5s
setInterval(() => {
  current++;
  if (current >= slides.length) current = 0;
  showSlide(current);
}, 5000);

// Flashcard flip
const flashcards = document.querySelectorAll('.flashcard');

flashcards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flip');
  });
});




const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');

let index = 0;
let interval;


const firstClone = images[0].cloneNode(true);
slides.appendChild(firstClone);


const dotsContainer = document.createElement('div');
dotsContainer.classList.add('dots');
images.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    index = i;
    updateSlide();
    resetInterval();
  });
  dotsContainer.appendChild(dot);
});
document.querySelector('.carousel').appendChild(dotsContainer);

function updateSlide() {
  slides.style.transition = "transform 0.6s ease-in-out";
  slides.style.transform = `translateX(${-index * 100}%)`;

  
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index % images.length);
  });
}

function nextSlide() {
  index++;
  updateSlide();

  if (index === images.length) {
    
    setTimeout(() => {
      slides.style.transition = "none";
      index = 0;
      slides.style.transform = `translateX(0)`;
    }, 600); 
  }
}

function prevSlide() {
  if (index === 0) {
    index = images.length - 1;
    slides.style.transition = "none";
    slides.style.transform = `translateX(${-index * 100}%)`;
    setTimeout(() => {
      slides.style.transition = "transform 0.6s ease-in-out";
      index--;
      updateSlide();
    }, 20);
  } else {
    index--;
    updateSlide();
  }
}


interval = setInterval(nextSlide, 3000);

function resetInterval() {
  clearInterval(interval);
  interval = setInterval(nextSlide, 3000);
}


const prevBtn = document.createElement('button');
const nextBtn = document.createElement('button');
prevBtn.innerText = "◀";
nextBtn.innerText = "▶";
prevBtn.classList.add('btn', 'prev');
nextBtn.classList.add('btn', 'next');

prevBtn.addEventListener('click', () => {
  prevSlide();
  resetInterval();
});
nextBtn.addEventListener('click', () => {
  nextSlide();
  resetInterval();
});

document.querySelector('.carousel').appendChild(prevBtn);
document.querySelector('.carousel').appendChild(nextBtn);

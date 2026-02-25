document.querySelectorAll(".slider").forEach(slider => {

  const slides = slider.querySelector(".slides");
  const images = slides.querySelectorAll("img");

  let index = 0;

  slider.querySelector(".next").onclick = () => {
    index = (index + 1) % images.length;
    slides.style.transform = `translateX(-${index * 100}%)`;
  };

  slider.querySelector(".prev").onclick = () => {
    index = (index - 1 + images.length) % images.length;
    slides.style.transform = `translateX(-${index * 100}%)`;
  };

});



const menuToggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

menuToggle.addEventListener('click', () => {
    if(navbar.style.display === 'flex') {
        navbar.style.display = 'none';
    } else {
        navbar.style.display = 'flex';
    }
});




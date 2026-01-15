let index = 0;
const slider = document.getElementById("slider");
const totalSlides = slider.children.length;
// console.log(index);

// console.log(totalSlides);


function updateSlide() {
  slider.style.transform = `translateX(-${index * 100}%)`;
  
}

function nextSlide() {
  index = (index +  1)% totalSlides;
//   console.log(totalSlides);
  
  updateSlide();
//   console.log(nextSlide);
  
}

function prevSlide() {
  index = (index - 1 + totalSlides) % totalSlides;
  // console.log(prevSlide);
  
  updateSlide();
}

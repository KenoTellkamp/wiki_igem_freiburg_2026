document.addEventListener("DOMContentLoaded", function() {
  const carouselBoxes = document.querySelectorAll(".carousel-box");

  const carouselSlides = []; // keeps nodeLists of all slide in each carousel
  let currentIndices = []; // keeps track of current indices for each carousel
  for (let i = 0; i < carouselBoxes.length; i++)
  {
    carouselSlides.push(carouselBoxes[i].querySelectorAll(".carousel-item"));
    currentIndices.push(0);

    nextBtn = carouselBoxes[i].querySelector(".carousel-btn.next");
    nextBtn.addEventListener("click", () => {
      prevIndex = currentIndices[i];
      currentIndices[i] = (currentIndices[i] + 1) % carouselSlides[i].length;
      showSlide(carouselSlides[i], prevIndex, currentIndices[i]);
    });
    

    prevBtn = carouselBoxes[i].querySelector(".carousel-btn.prev");
    prevBtn.addEventListener("click", () => {
      prevIndex = currentIndices[i];
      currentIndices[i] = (currentIndices[i] - 1 + carouselSlides[i].length) % carouselSlides[i].length;
      showSlide(carouselSlides[i], prevIndex, currentIndices[i]);
    });
    showSlide(carouselSlides[i], -1, 0); // initial display of the first slide
  }
  console.log(carouselBoxes, carouselSlides);

  function showSlide(carouselSlides, prevIndex, newIndex)
  {
    if (prevIndex >= 0) carouselSlides[prevIndex].classList.remove("active");
    carouselSlides[newIndex].classList.add("active");
  }
});

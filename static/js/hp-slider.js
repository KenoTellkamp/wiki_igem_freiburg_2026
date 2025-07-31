document.addEventListener('DOMContentLoaded', function() {
    function initSlider(sliderContainer) {
        let slideIndex = 0;
        const slides = sliderContainer.querySelectorAll('.slide');
        const colors = ["#f8eeff"]; // colors for each slide

        sliderContainer.style.transition = 'background-color 1s ease';

        function showSlide(n) {
            slideIndex = n;

            for (let i = 0; i < slides.length; i++) {
                slides[i].style.display = 'none';
            }

            slides[slideIndex].style.display = 'block';
            sliderContainer.style.backgroundColor = colors[slideIndex];
        }

        function prevSlide() {
            if (slideIndex === 0) {
                showSlide(slides.length - 1);
            } else {
                showSlide(slideIndex - 1);
            }
        }

        function nextSlide() {
            if (slideIndex === slides.length - 1) {
                showSlide(0);
            } else {
                showSlide(slideIndex + 1);
            }
        }

        showSlide(slideIndex);

        const prevButton = sliderContainer.querySelector('.prev-button');
        const nextButton = sliderContainer.querySelector('.next-button');

        prevButton.addEventListener('click', prevSlide);
        nextButton.addEventListener('click', nextSlide);
    }

    const sliderContainers = document.querySelectorAll('.slider-container');
    sliderContainers.forEach(initSlider);
});
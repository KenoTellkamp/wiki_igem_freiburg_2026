document.addEventListener('DOMContentLoaded', function() {
    function initSlider(sliderContainer) {
        //initate slideIndex
        let slideIndex = 0;

        //call all elements
        const slider = sliderContainer.querySelector('.slider');
        const cloneSlider = sliderContainer.querySelector('.slider-clone');
        const icons = sliderContainer.querySelectorAll('.slide-icon');
        const slidesAll = sliderContainer.querySelectorAll('.slide');
        const buttons = sliderContainer.querySelectorAll('.button-icon');

        //split slides into normal and clone
        const half = Math.floor(slidesAll.length / 2);
        const slides = Array.from(slidesAll).slice(0, half);
        const cloneSlides = Array.from(slidesAll).slice(half + 1);
        cloneSlides.push(slidesAll[half]); //add first slide to end of clone slides for looping effect

        //define colors for slides
        const colors = ["#5aaeae", "#6cbe95", "#F9C46C", "#fa907a", "#5aaeae", "#6cbe95", "#F9C46C", "#fa907a", "#5aaeae", "#6cbe95", "#F9C46C", "#fa907a", "#5aaeae", "#6cbe95", "#F9C46C", "#fa907a"];

        //intial clone position
        cloneSlider.style.transform = `rotate(90deg)`;
        setTimeout(() => {
            cloneSlider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";  //give clone correct transition animation
        }, 20);


        function showSlide(slideIndex) {
            //hide all slides
            for (let i = 0; i < slides.length; i++) {
                slides[i].scrollTop = 0;
                slides[i].style.display = 'none';
            }
            //show current slide
            slides[slideIndex].style.display = 'flex';
            slider.style.backgroundColor = colors[slideIndex];
        }
        
        function dissappearText() {
            for (let i = 0; i < slidesAll.length; i++) {
                slidesAll[i].style.opacity = 0;
            }
            buttons.forEach(button => button.style.opacity = 0);
        }

        function appearText() {
            for (let i = 0; i < slidesAll.length; i++) {
                slidesAll[i].style.opacity = 1;
            }
            buttons.forEach(button => button.style.opacity = 1);
        }

        function showIcon(slideIndex) {
            //hide all icons
            for (let i = 0; i < icons.length; i++) {
                icons[i].style.opacity = 0;
            }
            //show current icon
            icons[slideIndex].style.opacity = 1;
        }

        function showCloneSlide(slideIndex) {
            //hide all clone slides
            for (let i = 0; i < cloneSlides.length; i++) {
                cloneSlides[i].style.display = 'none';
            }

            //show current clone slide
            cloneSlides[slideIndex].style.display = 'flex';
            const title = cloneSlides[slideIndex].querySelector(".eng-cycle-title");
            const titleText = title ? title.innerText.trim() : ""; // Use .innerText and trim whitespace
            if (titleText === "Design") {
                cloneSlider.style.backgroundColor = colors[0];
            } else if (titleText === "Build") {
                cloneSlider.style.backgroundColor = colors[1];
            } else if (titleText === "Test") {
                cloneSlider.style.backgroundColor = colors[2];
            } else if (titleText === "Learn") {
                cloneSlider.style.backgroundColor = colors[3];
            } else if (titleText === "Design 2") {
                cloneSlider.style.backgroundColor = colors[0];
            } else if (titleText === "Build 2") {
                cloneSlider.style.backgroundColor = colors[1];
            } else if (titleText === "Test 2") {
                cloneSlider.style.backgroundColor = colors[2];
            } else if (titleText === "Learn 2") {
                cloneSlider.style.backgroundColor = colors[3];
            }
        }

        function nextSlide() {
            //Make text dissappear and reappear
            // dissappearText(); //make text dissappear for transition
            // setTimeout(() => {
            //     appearText(); //make text reappear after transition
            // }, 1000);

            //Rotate both sliders
            slider.style.transform = `rotate(-90deg)`;
            cloneSlider.style.transform = `rotate(0deg)`;

            //Show next icon or reset icons to beginning
            if (slideIndex === slides.length - 1) { //if at the last slide
                showIcon(0);    //show first icon
            } else {
                showIcon(slideIndex + 1);   //show next icon
            }

            //Show next slide or reset slides to beginning, also rotate slides back to switch out clone for normal slide
            setTimeout(() => {  //wait until animation is done
                if (slideIndex === slides.length - 1) { //if at the last slide
                    showSlide(0);   //show first slide
                    setTimeout(() => {  //wait until new slide is shown
                        //remove transition animations to make instant switch
                        slider.style.transition = "none";
                        cloneSlider.style.transition = "none";
                        //rotate sliders back
                        slider.style.transform = `rotate(0deg)`;
                        cloneSlider.style.transform = `rotate(90deg)`;
                        //add transitions animations back in
                        setTimeout(() => { //wait until instant rotation is done
                            slider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";
                            cloneSlider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";
                        }, 20);
                        showCloneSlide(0);  //show second slide for clone (beginning in array)
                        slideIndex = 0; //increase slide index
                    }, 20);
                } else {
                    showSlide(slideIndex + 1);  //show next slide
                    setTimeout(() => {  //wait until next slide is shown
                        //remove transition animations to make instant switch
                        slider.style.transition = "none";
                        cloneSlider.style.transition = "none";
                        //rotate slides back
                        slider.style.transform = `rotate(0deg)`;
                        cloneSlider.style.transform = `rotate(90deg)`;
                        //add transitions animations back in
                        setTimeout(() => {  //wait until instant rotation is done
                            slider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";
                            cloneSlider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";
                        }, 20);
                        showCloneSlide(slideIndex + 1);  //show next slide for clone
                        slideIndex += 1; //increase slide index
                    }, 20);
                }
            }, 1000);   //same time as transition animation
        }

        
        function prevSlide() {
            // currentAngle += 90; // Adjusted to correctly rotate in the opposite direction
            // if (slideIndex === 0) {
            //     showSlide(slides.length - 1);
            // } else {
            //     showSlide(slideIndex - 1);
            // }
            cloneSlider.style.transition = "none"; //remove transition animation for clone to make instant switch
            cloneSlider.style.transform = `rotate(-90deg)`; //rotate clone to front instantly
            setTimeout(() => { //wait until instant rotation is done
                cloneSlider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";

                //Show next icon or reset icons to beginning
                if (slideIndex === 0) { //if at the first slide
                    showIcon(slides.length-1);    //show first icon
                    showCloneSlide(slides.length - 2); //show last slide for clone
                } else if (slideIndex === 1) { //if at the second slide
                    showIcon(slideIndex - 1);    //show first icon
                    showCloneSlide(slides.length - 1); //show first slide for clone
                } else {
                    showIcon(slideIndex - 1);   //show previous icon
                    showCloneSlide(slideIndex - 2); //show previous slide for clone
                }

                //Rotate both sliders
                slider.style.transform = `rotate(90deg)`;
                cloneSlider.style.transform = `rotate(0deg)`;

                //Show next slide or reset slides to beginning, also rotate slides back to switch out clone for normal slide
                setTimeout(() => {  //wait until animation is done
                    if (slideIndex === 0) { //if at the first slide
                        showSlide(slides.length-1);   //show last slide
                        setTimeout(() => {  //wait until new slide is shown
                            //remove transition animations to make instant switch
                            slider.style.transition = "none";
                            cloneSlider.style.transition = "none";
                            //rotate sliders back
                            slider.style.transform = `rotate(0deg)`;
                            cloneSlider.style.transform = `rotate(90deg)`;
                            //add transitions animations back in
                            setTimeout(() => { //wait until instant rotation is done
                                slider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";
                                cloneSlider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";
                            }, 20);
                            showCloneSlide(slides.length-1);  //show first slide for clone (end in array)
                            slideIndex = slides.length-1; //increase slide index
                        }, 20);
                    } else {
                        showSlide(slideIndex - 1);  //show next slide
                        setTimeout(() => {  //wait until next slide is shown
                            //remove transition animations to make instant switch
                            slider.style.transition = "none";
                            cloneSlider.style.transition = "none";
                            //rotate slides back
                            slider.style.transform = `rotate(0deg)`;
                            cloneSlider.style.transform = `rotate(90deg)`;
                            //add transitions animations back in
                            setTimeout(() => {  //wait until instant rotation is done
                                slider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";
                                cloneSlider.style.transition = "transform 1s cubic-bezier(0.77, 0, 0.175, 1)";
                            }, 20);
                            showCloneSlide(slideIndex - 1);  //show next slide for clone
                            slideIndex -= 1; //increase slide index
                        }, 20);
                    }
                }, 1000);   //same time as transition animation
            }, 20);
        }



        //Button section
        const nextButton = sliderContainer.querySelector('.next-button');
        const prevButton = sliderContainer.querySelector('.back-button');

        nextButton.addEventListener('click', nextSlide);
        prevButton.addEventListener('click', prevSlide);

        showSlide(slideIndex);  //show first slide
        showIcon(slideIndex);   //show first icon
        showCloneSlide(slideIndex); //show second slide for clone
    }

    const sliderContainers = document.querySelectorAll('.slider-container');    //Select all slider containers
    sliderContainers.forEach(initSlider);   //Initialize each slider
});
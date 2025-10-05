document.addEventListener("DOMContentLoaded", function() {
//   const slides = document.querySelectorAll(".carousel-item");
//   const nextBtn = document.querySelector(".carousel-btn.next");
//   const prevBtn = document.querySelector(".carousel-btn.prev");
//   let current = 0;
});

function showProtocol(buttonid) {
  document.getElementById(buttonid).classList.toggle("active");
  const btn = document.querySelector(`[onclick*="${buttonid}"]`);
  if (btn) btn.classList.toggle("active");
  // slides.forEach((slide, i) => {
    //   slide.classList.remove("active");
    //   if (i === index) {
    //     slide.classList.add("active");
    //   }
    // });
}
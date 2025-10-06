document.addEventListener('DOMContentLoaded', function() {
    const loadTime = new Date();
    larry_appeared = false;

    function animate() {
        const now = new Date();
        time_on_page = (now - loadTime) / 1000;
        if (time_on_page > 10 && !larry_appeared) {
            console.log("Larry should appear");
            larry_appeared = true;
        }
        requestAnimationFrame(animate);
        //setPopupSize();
    }
    animate();

    // Close hp-popup-modal when clicking on it --> outside of hp-popup-container
    const modal = document.querySelector(".hp-popup-modal");
    window.onclick = function(event) {
    if (event.target == modal) {
        hidePopup();
    }
    }

    updateArrow();
    window.addEventListener('resize', updateArrow);
    window.addEventListener("load", updateArrow);
});


//function not in use, can be deleted but kept in case needed again
function setPopupSize()
{
    const popup = document.getElementById("person-popup");
    if (popup.style.display === "flex") {
        console.log("Resizing popup");
        const imageContainer = document.querySelector('.image-container');
        const rect = imageContainer.getBoundingClientRect();
        popup.style.top = rect.top + window.scrollY + 'px';
        popup.style.left = rect.left + window.scrollX + 'px';

        const marginLeft = 300;
        const marginRight = 50;
        const marginTop = 100;
        const marginBottom = 100;
        popup.style.width = rect.width - marginLeft - marginRight + 'px';
        popup.style.height = rect.height - marginTop - marginBottom + 'px';
        popup.style.marginLeft = marginLeft + 'px';
        popup.style.marginRight = marginRight + 'px';
        popup.style.marginTop = marginTop + 'px';
        popup.style.marginBottom = marginBottom + 'px';
    }
}

function showPopup(name)
{
    const popup = document.querySelector(`.hp-popup-container#${name}`);
    const modal = document.querySelector(`.hp-popup-modal#${name}`);

    popup.style.display = "flex";
    modal.style.display = "flex";
}

function hidePopup()
{
    const popups = document.querySelectorAll(".hp-popup-container");
    const modal = document.querySelectorAll(".hp-popup-modal");

    popups.forEach(popup => {
        popup.style.display = "none";
    });
    modal.forEach(modal => {
      modal.style.display = "none";
    });
}

function updateArrow() {
  const start = document.getElementById("arrow-start").getBoundingClientRect();
  const end   = document.getElementById("hp-h1").getBoundingClientRect();
  const end2   = document.getElementById("hp-h2").getBoundingClientRect();
  const end3   = document.getElementById("hp-h3").getBoundingClientRect();
  const middle = document.querySelector(".hp-value-title").getBoundingClientRect();
  const container = document.querySelector(".hp-grid").getBoundingClientRect();
//   const oneRem = parseFloat(getComputedStyle(document.documentElement).fontSize);

  // Calculate positions relative to container
  const radius = 12; // adjust corner roundness
  const startX = start.right - start.width*0.1;
  const startY = start.bottom - container.top; // bottom of start box
  const midY = middle.bottom - container.top; // bottom of middle box
  const endX   = end.left - container.left;    // left side of end box
  const endY   = end.top + end.height/2 - container.top;
  const endY2   = end2.top + end2.height/2 - container.top;
  const endY3   = end3.top + end3.height/2 - container.top;

  // Define a path with 90° angles (L-shape)
  const pathData = `
    M ${startX} ${startY}
    V ${midY-radius}
    A ${radius} ${radius} 0 0 1 ${startX - radius} ${midY}
    H ${(endX-end.left*0.22)+radius}
    A ${radius} ${radius} 0 0 0 ${(endX-end.left*0.22)} ${midY + radius}
    V ${endY-radius}
    A ${radius} ${radius} 0 0 0 ${(endX-end.left*0.22)+radius} ${endY}
    H ${endX}
  `;

  // Define the forked path to the second div
  const pathData2 = `
    M ${endX-end.left*0.22} ${endY-radius}
    V ${endY2-radius}
    A ${radius} ${radius} 0 0 0 ${(endX-end.left*0.22)+radius} ${endY2}
    H ${endX}
  `;

  // Define the forked path to the second div
  const pathData3 = `
    M ${endX-end.left*0.22} ${endY2-radius}
    V ${endY3-radius}
    A ${radius} ${radius} 0 0 0 ${(endX-end.left*0.22)+radius} ${endY3}
    H ${endX}
  `;

  document.getElementById("arrowPath").setAttribute("d", pathData);
  document.getElementById("arrowPath2").setAttribute("d", pathData2);
  document.getElementById("arrowPath3").setAttribute("d", pathData3);

  // Resize SVG to cover the container
  const svg = document.querySelector(".arrow-svg");
  svg.setAttribute("width", container.width);
  svg.setAttribute("height", container.height);
}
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
    const popup = document.getElementById(name);
    const modal = document.querySelector(".hp-popup-modal");

    popup.style.display = "flex";
    modal.style.display = "flex";
}

function hidePopup()
{
    const popups = document.querySelectorAll(".hp-popup-container");
    const modal = document.querySelector(".hp-popup-modal");

    popups.forEach(popup => {
        popup.style.display = "none";
    });
    modal.style.display = "none";
}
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
        setPopupSize();
    }
    animate();
});

function setPopupSize()
{
    const popup = document.getElementById("person-popup");
    if (popup.style.display === "block") {
        console.log("Resizing popup");
        const imageContainer = document.querySelector('.image-container');
        const rect = imageContainer.getBoundingClientRect();
        popup.style.position = 'absolute';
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
    const popup = document.getElementById("person-popup");

    const imageContainer = document.querySelector('.image-container');
    const rect = imageContainer.getBoundingClientRect();
    popup.style.position = 'absolute';
    popup.style.top = rect.top + window.scrollY + 'px';
    popup.style.left = rect.left + window.scrollX + 'px';

    const margin = 25;
    popup.style.width = rect.width - 2 * margin + 'px';
    popup.style.height = rect.height - 2 * margin + 'px';
    popup.style.margin = margin + 'px';

    popup.style.display = "block";
}

function hidePopup()
{
    const popup = document.getElementById("person-popup");
    popup.style.display = "none";
}
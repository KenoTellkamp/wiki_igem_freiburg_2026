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
    }

    animate();
});

function showPopup()
{
    console.log("Show popup");
    const popup = document.getElementById("person-popup");
    popup.style.display = "block";
}

function hidePopup()
{
    console.log("Hide popup");
    const popup = document.getElementById("person-popup");
    popup.style.display = "none";
}
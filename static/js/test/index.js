   
document.addEventListener('DOMContentLoaded', function() {   
    normalizedMaximumScroll = 0

    function everyFrame() {
        // Get current scroll position and normalize by page height
        const scrollY = window.scrollY;
        const pageHeight = document.body.scrollHeight - window.innerHeight;
        const normalizedScroll = pageHeight > 0 ? scrollY / pageHeight : 1;

        // Update maximum if current normalized scroll is greater
        normalizedMaximumScroll = Math.min(Math.max(normalizedMaximumScroll, normalizedScroll), 1);

        requestAnimationFrame(everyFrame);
    }

    requestAnimationFrame(everyFrame);
});
 
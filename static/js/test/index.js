   
document.addEventListener('DOMContentLoaded', function() {   
    const repebody_viewer = document.getElementById('repebody-viewer');
    normalizedMaximumScroll = 0

    function everyFrame() {
        if (repebody_viewer !== null)
        {
            camera_orbit = repebody_viewer.getCameraOrbit();
            console.log(camera_orbit.theta + " " + camera_orbit.phi);
            camera_orbit.theta = 0;
            camera_orbit.phi = 1;

            repebody_viewer.setCameraOrbit(camera_orbit);
        }
        // Get current scroll position and normalize by page height
        const scrollY = window.scrollY;
        const pageHeight = document.body.scrollHeight - window.innerHeight;
        const normalizedScroll = pageHeight > 0 ? scrollY / pageHeight : 1;

        // Update maximum if current normalized scroll is greater
        normalizedMaximumScroll = Math.min(Math.max(normalizedMaximumScroll, normalizedScroll), 1);
        console.log(normalizedMaximumScroll);

        requestAnimationFrame(everyFrame);
    }

    requestAnimationFrame(everyFrame);
});
 
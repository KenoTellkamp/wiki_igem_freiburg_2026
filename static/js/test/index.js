   
document.addEventListener('DOMContentLoaded', function() {   
    normalizedMaximumScroll = 0

    const knots = [[0, 0], [0.5, 100], [0.8, 300], [1, 400], [0, 1000]]; // Any number of knots, X coordinate in %, Y in px
    // this is so the x coordinates fit independent of screen width and y coordinates don't change if the div expands vertically

    const canvas = document.getElementById('bezier-canvas');
    const scaleFactor = 2;
    const ctx = canvas.getContext('2d');
    ctx.canvas.width = canvas.clientWidth * scaleFactor;
    ctx.canvas.height = canvas.clientHeight * scaleFactor;

    function everyFrame() {
        // Get current scroll position and normalize by page height
        const scrollY = window.scrollY;
        const pageHeight = document.body.scrollHeight - window.innerHeight;
        const normalizedScroll = pageHeight > 0 ? scrollY / pageHeight : 1;

        // Update maximum if current normalized scroll is greater
        normalizedMaximumScroll = Math.min(Math.max(normalizedMaximumScroll, normalizedScroll), 1);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawPartialBezier(ctx, knots, normalizedMaximumScroll);

        requestAnimationFrame(everyFrame);
    }

    everyFrame();
});

// De Casteljau's algorithm for any number of knots
function getBezierPoint(knots, t) {
    let points = knots.map(p => ({x: p[0], y: p[1]}));
    while (points.length > 1) {
        points = points.map((p, i, arr) => {
            if (i === arr.length - 1) return null;
            return {
                x: arr[i].x * (1 - t) + arr[i + 1].x * t,
                y: arr[i].y * (1 - t) + arr[i + 1].y * t
            };
        }).filter(Boolean);
    }
    return points[0];
}

// Returns an array of points along the curve from 0 to t
function getBezierCurve(knots, t, steps = 100) {
    const points = [];
    for (let i = 0; i <= steps * t; i++) {
        const tt = i / steps;
        points.push(getBezierPoint(knots, tt));
    }
    return points;
}

// Example usage: draw on canvas
function drawPartialBezier(ctx, knots, t, steps = 100) {
    const curve = getBezierCurve(knots, t, steps);
    const lineWidth = 50;

    ctx.beginPath();
    ctx.arc(curve[0].x * ctx.canvas.width, curve[0].y, lineWidth/2, 0, 2 * Math.PI);
    ctx.arc(curve[curve.length - 1].x * ctx.canvas.width, curve[curve.length - 1].y, lineWidth/2, 0, 2 * Math.PI);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(curve[0].x * ctx.canvas.width, curve[0].y);
    for (let i = 1; i < curve.length; i++) {
        ctx.lineTo(curve[i].x * ctx.canvas.width, curve[i].y);
    }
    ctx.lineWidth = lineWidth;
    ctx.stroke();
}
 
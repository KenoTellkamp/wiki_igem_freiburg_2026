   
document.addEventListener('DOMContentLoaded', function() {   

    /*let knots = [
        [0, 3], // defines the start point
        [5, 0], // defines offset of the previous point
        [0, 1],
        [85, 0],
        [0, 3.7],
        [-80, 0],
        [0, 0.8],
        [50, 0],
        [0, 3.5],
        [-50, 0],
        [0, 1.4],
        [75, 0],
        [0, 1],
        [-70, 0],
        [0, 5.5],
        [70, 0],
        [0, 1.6],
        [-60, 0],
        [0, 5],
        [60, 0],
        [0, 2],
        [-50, 0],
        [0, 6],
        [50, 0],
        [0, 3.3],
        [-75, 0],
        [0, 1.1],
        [25, 0],
        [0, 5],
        [35, 0],
        [0, 1],
        [-55, 0],
        [0, 4.5],
        [70, 0],
        [0, 2],
        [-65, 0],
        [0, 5],
        [55, 0],
        [0, 3.4],
        [-50, 0],
        [0, 6.3],
        [50, 0],
        [0, 6],
        [-70, 0],
        [0, 2.7],
        [70, 0],
        [0, 8],
        [15, 0],
        [0, 4],
        [-80, 0],
        [0, 2],
        [65, 0],
        [0, 1.2],
        [-100, 0],
    ];*/

    let knots = [
        [0, 0], // defines the start point
        [100, 100], // defines offset of the previous point
    ];

    const canvas = document.getElementById('bezier-canvas');
    const scaleFactor = 1;
    const ctx = canvas.getContext('2d');
    ctx.canvas.width = canvas.clientWidth * scaleFactor;
    ctx.canvas.height = canvas.clientHeight * scaleFactor;


    progress = 0;

    function everyFrame() {
        // Resize canvas to fill window
        ctx.canvas.width = canvas.clientWidth * scaleFactor;
        ctx.canvas.height = canvas.clientHeight * scaleFactor;
        let scaledKnots = knots.map((p) => [p[0] * canvas.clientWidth * 1.02 / 100, p[1] * canvas.clientHeight * 1.003 / 100]);

        const canvasTop = canvas.getBoundingClientRect().top;
        const canvasHeight = canvas.getBoundingClientRect().height;
        const canvasScroll = (window.scrollY - canvasTop) / canvasHeight / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const currentY = drawLine(ctx, scaledKnots, 1);
        if (currentY < canvasScroll)
        { 
            progress += 0.001;
        }

        requestAnimationFrame(everyFrame);
    }

    everyFrame();
});

function drawLine(ctx, knots, t)
{
    t = Math.min(t, 1);
    let curve = knots.map(p => ({x: p[0], y: p[1]}));
    let currentX = curve[0].x;
    let currentY = curve[0].y;
    curve = curve.slice(1);

    lineWidth = 5;
    circleRadius = 25;

    totalLength = 0;
    for (let i = 0; i < curve.length; i++)
    {
        totalLength += Math.sqrt(curve[i].x * curve[i].x + curve[i].y * curve[i].y);
        totalLength += Math.PI * circleRadius / 2;
    }

    currentLength = 0;
    lineEnded = false;
    ctx.beginPath();
    ctx.strokeStyle = '#911b29';
    ctx.moveTo(currentX, currentY);
    for (let i = 0; i < curve.length; i++) {
        currentDir = [Math.sign(curve[i].x), Math.sign(curve[i].y)];
        currentAng = Math.atan2(curve[i].y, curve[i].x);

        direction = [curve[i].x - circleRadius * currentDir[0], curve[i].y - circleRadius * currentDir[1]];
        if (Math.hypot(direction[0], direction[1]) + currentLength > totalLength * t)
        {
            direction = [
                direction[0] / Math.hypot(direction[0], direction[1]) * (totalLength * t - currentLength),
                direction[1] / Math.hypot(direction[0], direction[1]) * (totalLength * t - currentLength)
            ];
            lineEnded = true;
        }
        currentX += direction[0];
        currentY += direction[1];
        currentLength += Math.hypot(direction[0], direction[1]);
        ctx.lineTo(currentX, currentY);
        if (lineEnded || i === curve.length - 1) break;

        futureDir = [Math.sign(curve[i+1].x), Math.sign(curve[i+1].y)];
        futureAng = Math.atan2(-curve[i+1].y, -curve[i+1].x);
        currentX += circleRadius * futureDir[0];
        currentY += circleRadius * futureDir[1];
        currentLength += Math.PI * circleRadius / 2;
        counterclockwise = currentAng - futureAng > Math.PI;
        if (currentLength + Math.PI * circleRadius / 2 > totalLength * t)
        {
            remainder = (totalLength * t - currentLength) / (Math.PI * circleRadius / 2);
            if (counterclockwise)
            {
                angDiff = Math.PI - (currentAng - futureAng);
                currentAng = futureAng + angDiff * (remainder + 1) / 2;
            }
            else
            {
                angDiff = currentAng - futureAng;
                currentAng = futureAng + angDiff * (remainder + 1) / 2;
            }
            
            lineEnded = true;
        }

        ctx.arc(currentX, currentY, circleRadius, futureAng, currentAng, counterclockwise);
        if (lineEnded) break;
        
        currentX += circleRadius * currentDir[0];
        currentY += circleRadius * currentDir[1];
        currentLength += Math.hypot(circleRadius * currentDir[0], circleRadius * currentDir[1]);
        ctx.moveTo(currentX, currentY);
    }
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    return currentY / ctx.canvas.height;
}
 
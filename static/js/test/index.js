   
document.addEventListener('DOMContentLoaded', function() {   

    let knots = [
        [0, 3], // defines the start point
        [5, 0], // defines offset of the previous point
        [0, 1.3],
        [85, 0],
        [0, 4.8],
        [-80, 0],
        [0, 0.9],
        [50, 0],
        [0, 3.9],
        [-50, 0],
        [0, 1.5],
        [75, 0],
        [0, 1.5],
        [-70, 0],
        [0, 5.2],
        [70, 0],
        [0, 1.4],
        [-60, 0],
        [0, 5.4],
        [65, 0],
        [0, 3],
        [-55, 0],
        [0, 6],
        [50, 0],
        [0, 3.1],
        [-75, 0],
        [0, 1.5],
        [25, 0],
        [0, 5.7],
        [35, 0],
        [0, 1],
        [-55, 0],
        [0, 4.8],
        [70, 0],
        [0, 1.9],
        [-65, 0],
        [0, 5.6],
        [55, 0],
        [0, 3.75],
        [-50, 0],
        [0, 7.1],
        [50, 0],
        [0, 5.7],
        [-68, 0],
        [0, 2.85],
        [68, 0],
        [0, 8.45],
        [15, 0],
        [0, 4],
        [-80, 0],
        [0, 2.35],
        [65, 0],
        [0, 1.9],
        [-100, 0],
    ];

    const canvas = document.getElementById('bezier-canvas');
    const scaleFactor = 1;
    const ctx = canvas.getContext('2d');
    ctx.canvas.width = canvas.clientWidth * scaleFactor;
    ctx.canvas.height = canvas.clientHeight * scaleFactor;

    let currentY = 0;
    progress = 0;

    function everyFrame() {
        // Resize canvas to fill window
        ctx.canvas.width = canvas.clientWidth * scaleFactor;
        ctx.canvas.height = canvas.clientHeight * scaleFactor;
        let scaledKnots = knots.map((p) => [p[0] * ctx.canvas.width / 100, p[1] * ctx.canvas.height / 100]);

        const canvasTop = canvas.getBoundingClientRect().top;
        const canvasHeight = canvas.getBoundingClientRect().height;
        const canvasScroll = (window.scrollY - canvasTop) / canvasHeight / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        currentY = drawLineNew(ctx, scaledKnots, 1.17 * progress);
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
    let expectedY = currentY;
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
        expectedY += curve[i].y;
        currentLength += Math.hypot(circleRadius * currentDir[0], circleRadius * currentDir[1]);
        ctx.strokeText("    " + Math.round(currentY / ctx.canvas.height * 100) + " " + Math.round(expectedY / ctx.canvas.height * 100), currentX, currentY);
        ctx.moveTo(currentX, currentY);
    }
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    return currentY / ctx.canvas.height;
}

function drawLineNew(ctx, knots, t)
{
    let curve = knots.map(p => ({x: p[0], y: p[1]}));
    let currentX = curve[0].x;
    let currentY = curve[0].y;
    let currentLength = 0;
    curve = curve.slice(1);

    lineWidth = 0.4 * ctx.canvas.width / 100;
    circleRadius = 2 * ctx.canvas.width / 100;

    totalLength = 0;
    for (let i = 0; i < curve.length; i++)
    {
        totalLength += Math.hypot(curve[i].x, curve[i].y);
        totalLength -= 2 * circleRadius + Math.PI * circleRadius / 2;
    }
    totalLength -= Math.PI * circleRadius / 2;
    console.log(totalLength, curve.reduce((a, b) => a + Math.hypot(b.x, b.y), 0));

    lineEnded = false;
    ctx.beginPath();
    ctx.strokeStyle = '#911b29';
    ctx.moveTo(currentX, currentY);
    for (let i = 0; i < curve.length; i++) {
        currentDir = [Math.sign(curve[i].x), Math.sign(curve[i].y)];

        oldX = currentX;
        oldY = currentY;
        currentX += curve[i].x;
        currentY += curve[i].y;

        // draw line segment
        lineTarget = [currentX - currentDir[0] * circleRadius, currentY - currentDir[1] * circleRadius];
        lineVector = [lineTarget[0] - oldX, lineTarget[1] - oldY];
        lineVectorLength = Math.hypot(lineVector[0], lineVector[1]);
        if (lineVectorLength + currentLength > totalLength * t)
        {
            scaling = (totalLength * t - currentLength) / lineVectorLength;
            lineVector = [currentDir[0] * circleRadius + (lineVector[0] - currentDir[0] * circleRadius) * scaling, currentDir[1] * circleRadius + (lineVector[1] - currentDir[1] * circleRadius) * scaling];
            lineTarget = [oldX + lineVector[0], oldY + lineVector[1]];
            currentX = oldX + lineVector[0] * scaling;
            currentY = oldY + lineVector[1] * scaling;
            lineEnded = true;
        }
        ctx.lineTo(lineTarget[0], lineTarget[1]);
        currentLength += Math.hypot(curve[i].x, curve[i].y) - 2 * circleRadius;
        if (lineEnded || i == curve.length - 1) break;

        // draw connecting arc
        futureDir = [Math.sign(curve[i+1].x), Math.sign(curve[i+1].y)];
        startAng = Math.atan2(-futureDir[1], -futureDir[0]);
        endAng = Math.atan2(currentDir[1], currentDir[0]);
        counterclockwise = endAng - startAng > Math.PI;
        if (counterclockwise)
        {
            startAng += 2 * Math.PI;
        }
        angDiff = Math.abs(startAng - endAng);
        angDiff = Math.min(angDiff, 2 * Math.PI - angDiff);
        if (currentLength + circleRadius * angDiff > totalLength * t)
        {
            remainder = (totalLength * t - currentLength) / (circleRadius * angDiff);
            endAng = startAng + (endAng - startAng) * remainder;
            angDiff = Math.abs(startAng - endAng);
            angDiff = Math.min(angDiff, 2 * Math.PI - angDiff);
            lineEnded = true;
        }
        
        ctx.arc(currentX - (currentDir[0] - futureDir[0]) * circleRadius, currentY - (currentDir[1] - futureDir[1]) * circleRadius, circleRadius, startAng, endAng, counterclockwise);
        currentLength += circleRadius * angDiff;
        if (lineEnded) break;

        // move to the end of the arc
        ctx.moveTo(currentX + futureDir[0] * circleRadius, currentY + futureDir[1] * circleRadius);
        if (currentLength > totalLength * t) break;
        console.log(currentLength, totalLength);
    }
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    return currentY / ctx.canvas.height;
}
 
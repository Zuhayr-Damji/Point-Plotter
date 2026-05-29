// calculated using linear algebra
export function convertScreenToGraph(x, y, screenWidth, screenHeight, range) {
    return {
        x: x / (screenWidth / (range * 2)) - range,
        y: -y / (screenHeight / (range * 2)) + range
    };
}
export function convertGraphToScreen(x, y, screenWidth, screenHeight, range) {
    return {
        x: (screenWidth / (range * 2)) * (x + range),
        y: (screenHeight / -(range * 2)) * (y - range)
    };
}
export function drawAxisMarkers(ctx, x, y, isXaxis, text) {
    if (text === "0")
        return;
    ctx.beginPath();
    ctx.moveTo(x, y);
    if (isXaxis) {
        ctx.lineTo(x, y + 10);
        ctx.stroke();
        if (text[0] === "-")
            x -= 4;
        x -= 3;
        y += 25;
    }
    else {
        ctx.lineTo(x + 10, y);
        ctx.stroke();
        x += 20;
        y += 4;
    }
    ctx.fillText(text, x, y);
}
export function drawPoint(ctx, x, y, colour = "black") {
    console.log(colour);
    const radius = 3;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = colour;
    ctx.fill();
    ctx.stroke();
}
export function setupGrid(ctx, range, screen) {
    ctx.font = "12px Arial";
    let midPoint = {
        x: screen.width / 2,
        y: screen.height / 2
    };
    ctx.beginPath();
    ctx.moveTo(0, midPoint.y);
    ctx.lineTo(screen.width, midPoint.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(midPoint.x, 0);
    ctx.lineTo(midPoint.x, screen.height);
    ctx.stroke();
    for (let i = 1; i < range * 2; i++) {
        drawAxisMarkers(ctx, i * midPoint.x / range, midPoint.y, true, (i - 5).toString()); // x axis markers
        drawAxisMarkers(ctx, midPoint.x, i * midPoint.y / range, false, (5 - i).toString()); // y axis markers
    }
}
export function csvDownload(csvFileData) {
    //define the heading for each row of the data  
    var csv = 'x,y,group\n';
    //merge the data with CSV  
    csvFileData.forEach(function (row) {
        csv += row.join(',');
        csv += "\n";
    });
    var hiddenElement = document.createElement('a');
    hiddenElement.href = 'data:text/csv;charset=utf-8,' + encodeURI(csv);
    hiddenElement.target = '_blank';
    //provide the name for the CSV file to be downloaded  
    hiddenElement.download = 'Famous Personalities.csv';
    hiddenElement.click();
}

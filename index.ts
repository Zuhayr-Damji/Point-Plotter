import { setupGrid, group, drawPoint, convertScreenToGraph, csvDownload } from "./utils.js"

function addGroup(colour="",){
    // TODO: if theres already that colour then dont add anything
    const colourSelector = document.querySelector("#new-group-colour") as HTMLInputElement
    var groupsContainer = document.querySelector(".groups-container")
    var groupContainer = document.createElement("div")
    
    groupContainer.style.backgroundColor = colourSelector.value;
    groupContainer.style.minHeight = "200px";
    groupContainer.style.minWidth = "200px";
    var groupPointsList = document.createElement("ul");
    groupContainer?.appendChild(groupPointsList);
    groupsContainer?.appendChild(groupContainer);
    
    let tempGroup = { colour: colourSelector.value, points: [], container: groupContainer }
    groupContainer.onclick = ()=> {currentGroup = tempGroup; console.log(currentGroup)}
    currentGroup = tempGroup;
    groups.push(tempGroup)
}

function addPoint(x:number,y:number){
    const list = currentGroup.container.querySelector("ul");
    let listItem = document.createElement("li");
    listItem.innerHTML=`x: ${x}, y: ${y}`
    list?.appendChild(listItem);
    currentGroup.points.push({x:x, y:y});
}

var currentGroup: group;
var groups: group[] = [];



window.addEventListener("load", () => {
    const screen = document.querySelector("#screen") as HTMLCanvasElement;
    const ctx: CanvasRenderingContext2D = screen.getContext("2d") as CanvasRenderingContext2D;
    document.querySelector(".add-group-button")?.addEventListener("click", () => addGroup());
    document.querySelector(".export-button")?.addEventListener("click", () => exportToCSV());



    const range = 5; // graph goes from -range to range
    setupGrid(ctx, range, screen);
    
    addGroup();

    screen.addEventListener("pointerdown", (event: PointerEvent) => {
        const rect = screen.getBoundingClientRect();
        const canvasX = event.clientX - rect.left;
        const canvasY = event.clientY - rect.top;
        
        
        drawPoint(ctx, canvasX, canvasY, currentGroup.colour);
        const screenCoords = convertScreenToGraph(canvasX, canvasY, screen.width, screen.height, range);
        addPoint(Number(screenCoords.x.toFixed(2)),Number(screenCoords.y.toFixed(2)));
    })
})

function exportToCSV(){
    let csvData: number[][] = [];
    
    groups.forEach((group, groupIndex)=>{
        group.points.forEach((point, pointIndex)=>{
            csvData.push([point.x,point.y, groupIndex]);
        })
    })

    csvDownload(csvData);
}

// Todo: CRUD
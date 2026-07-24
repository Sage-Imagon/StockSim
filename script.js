const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

canvas.width = 500;
canvas.height = 300;

let points = [];

for(let i=0;i<30;i++){

    points.push(Math.random()*180+40);

}

function draw(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.strokeStyle="#00ff90";
    ctx.lineWidth=3;

    ctx.beginPath();

    ctx.moveTo(0,points[0]);

    for(let i=1;i<points.length;i++){

        ctx.lineTo(i*17,points[i]);

    }

    ctx.stroke();

}

function animate(){

    points.shift();

    let last=points[points.length-1];

    let next=last+(Math.random()*40-20);

    if(next<40) next=40;

    if(next>260) next=260;

    points.push(next);

    draw();

}

draw();

setInterval(animate,500);

document.getElementById("startBtn").addEventListener("click",()=>{

    alert("Welcome to the Stock Market Simulator! 🚀");

});
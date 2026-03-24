let bonzisbg = [
     "black",
     "grey",
     "white",
     "ghost",
     "blue",
     "cyan",
     "brown",
     "green",
     "lime",
     "purple",
     "red",
     "orange",
     "yellow",
     "pink",
     "pope",
     "incrediblegassy"
];
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
let bonziImage = new Image();
bonziImage.src = "../../img/bonzi/"+bonzisbg[Math.floor(Math.random()*bonzisbg.length)]+".png";
bonziImage.onload = () => {
    ctx.drawImage(bonziImage.src, Math.random()*window.innerWidth, Math.random*window.innerHeight)
}
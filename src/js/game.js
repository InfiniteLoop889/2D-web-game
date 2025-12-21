let canvas;
let world;

function init() {
  canvas = document.getElementById("canvas");
  // ctx = canvas.getContext("2d");
  world = new World(canvas);

  console.log("my char is ", world.character);
}

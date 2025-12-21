class MovableObject {
  x = 120;
  y = 300;
  width = 100;
  height = 150;
  img;

  loadImage(path) {
    this.img = new Image();
    this.img.src = path;
    console.log(this.img);
  }

  moveRight() {
    console.log("moving right");
  }

  moveLeft() {}
}

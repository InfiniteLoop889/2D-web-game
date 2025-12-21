class Cloud extends MovableObject {
  x = Math.random() * 500;
  y = 20;
  width = 500;
  height = 250;

  constructor() {
    super().loadImage("src/assets/images/5_background/layers/4_clouds/1.png");

    this.animate();

    // this.x = 200 + Math.random() * 500;
    // this.y = 20;
    // this.width = 200;
  }

  animate() {
    setInterval(() => {
      this.x -= 0.32;
    }, 1000 / 60);
  }
}

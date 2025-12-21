class Chicken extends MovableObject {
  x = 200 + Math.random() * 500;
  y = 370;
  height = 70;
  width = 70;

  constructor() {
    super().loadImage("src/assets/images/3_enemies_chicken/chicken_normal/1_walk/1_w.png");
  }
}

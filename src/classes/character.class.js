class Character extends MovableObject {
  y = 150;
  width = 120;
  height = 300;

  constructor() {
    super().loadImage("src/assets/images/2_character_pepe/2_walk/W-21.png");
  }

  jump() {}
}

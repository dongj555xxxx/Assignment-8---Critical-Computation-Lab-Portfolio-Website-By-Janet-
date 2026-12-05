
let player;
let memories = [];
let platforms = [];
let scene = 0;
let totalMemories = 0;
let currentMemories = 0;
let transitionPending = false;
let transitionTime = 0;

function setup() {
  let canvas = createCanvas(600, 400);
  canvas.parent("sketch-holder");
  player = new Player();
  loadScene(0);
}

function draw() {
  switch (scene) {
    case 0:
      drawScene1();
      break;
    case 1:
      drawScene2();
      break;
    case 2:
      drawScene3();
      break;
    case 3:
      drawEnding();
      break;
    case 4:
      drawGameOver();
      break;
  }

  if (scene < 3) {
    for (let p of platforms) {
      p.show();
    }

    player.update();

    for (let m of memories) {
      m.show();

      if (!m.found && player.touches(m)) {
        m.found = true;
        totalMemories++;
        currentMemories++;
      }
    }

    player.show();
    drawUI();

    if (currentMemories === memories.length && !transitionPending) {
      transitionPending = true;
      transitionTime = millis();
    }

    if (transitionPending && millis() - transitionTime > 700) {
      loadScene(scene + 1);
    }
  }
}

function drawScene1() {
  background(250, 222, 235);
  drawCityBlocks(225, 165, 195);
  fill(60);
  textSize(18);
  text("Where I Began", 20, 35);
}

function drawScene2() {
  background(224, 240, 222);
  drawCityBlocks(155, 195, 155);
  fill(60);
  textSize(18);
  text("Where I Got Lost", 20, 35);
}

function drawScene3() {
  background(232, 220, 245);
  drawCityBlocks(185, 160, 210);
  fill(60);
  textSize(18);
  text("Where I Became", 20, 35);
}

function drawCityBlocks(r, g, b) {
  for (let i = 0; i < 9; i++) {
    let x = i * 70;
    let h = 80 + (i % 3) * 35;

    fill(r, g, b);
    noStroke();
    rect(x, 365 - h, 50, h);

    fill(255, 220);
    for (let j = 0; j < 3; j++) {
      rect(x + 9, 365 - h + 15 + j * 20, 7, 8);
      rect(x + 29, 365 - h + 15 + j * 20, 7, 8);
    }
  }
}

function drawUI() {
  fill(60);
  textSize(13);
  text("MEMORIES: " + totalMemories + " / 11", 450, 30);
  text("LEFT / RIGHT: MOVE    SPACE: JUMP", 20, 385);
}

function drawEnding() {
  background(232, 220, 245);

  fill(60);
  textAlign(CENTER, CENTER);
  textSize(23);
  text("I am made of everywhere I've been.", width / 2, 165);

  drawButton("RESTART", width / 2, 235);
  textAlign(LEFT, BASELINE);
}

function drawGameOver() {
  background(232, 220, 245);

  fill(60);
  textAlign(CENTER, CENTER);
  textSize(28);
  text("GAME OVER", width / 2, 150);

  textSize(16);
  text("You fell! Try again.", width / 2, 190);

  drawButton("RESTART", width / 2, 250);
  textAlign(LEFT, BASELINE);
}

function drawButton(label, x, y) {
  rectMode(CENTER);
  noStroke();
  fill(235, 150, 190);
  rect(x, y, 130, 42, 12);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(15);
  text(label, x, y);
  rectMode(CORNER);
}

function loadScene(s) {
  scene = s;
  platforms = [];
  memories = [];
  currentMemories = 0;
  transitionPending = false;

  player.x = 25;
  player.y = 335;
  player.velocityY = 0;
  player.onGround = false;

  switch (scene) {
    case 0:
      platforms = [
        new Platform(0, 365, 85, 35),
        new Platform(100, 315, 100, 15),
        new Platform(225, 275, 100, 15),
        new Platform(350, 315, 100, 15),
        new Platform(475, 275, 110, 15)
      ];

      memories = [
        new Memory(115, 295),
        new Memory(165, 295),
        new Memory(245, 255),
        new Memory(495, 255)
      ];
      break;

    case 1:
      platforms = [
        new Platform(0, 365, 85, 35),
        new Platform(100, 315, 100, 15),
        new Platform(225, 265, 100, 15),
        new Platform(350, 305, 100, 15),
        new Platform(475, 245, 110, 15)
      ];

      memories = [
        new Memory(115, 295),
        new Memory(245, 245),
        new Memory(375, 285),
        new Memory(495, 225)
      ];
      break;

    case 2:
      platforms = [
        new Platform(0, 365, 85, 35),
        new Platform(100, 315, 100, 15),
        new Platform(255, 265, 100, 15),
        new Platform(435, 215, 130, 15)
      ];

      memories = [
        new Memory(130, 295),
        new Memory(285, 245),
        new Memory(485, 195)
      ];
      break;
  }
}

function restartGame() {
  totalMemories = 0;
  loadScene(0);
}

function keyPressed() {
  if (key === " " && scene < 3) {
    player.jump();
  }
}

function mousePressed() {
  if ((scene === 3 || scene === 4) &&
      mouseX > width / 2 - 65 &&
      mouseX < width / 2 + 65 &&
      mouseY > (scene === 3 ? 214 : 229) &&
      mouseY < (scene === 3 ? 256 : 271)) {
    restartGame();
  }
}

class Player {
  constructor() {
    this.x = 25;
    this.y = 335;
    this.w = 24;
    this.h = 30;
    this.speed = 3;
    this.gravity = 0.5;
    this.velocityY = 0;
    this.onGround = false;
  }

  update() {
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= this.speed;
    }

    if (keyIsDown(RIGHT_ARROW)) {
      this.x += this.speed;
    }

    this.x = constrain(this.x, 0, width - this.w);

    let previousY = this.y;
    this.velocityY += this.gravity;
    this.y += this.velocityY;
    this.onGround = false;

    for (let p of platforms) {
      if (
        this.x + this.w > p.x &&
        this.x < p.x + p.w &&
        previousY + this.h <= p.y &&
        this.y + this.h >= p.y &&
        this.velocityY >= 0
      ) {
        this.y = p.y - this.h;
        this.velocityY = 0;
        this.onGround = true;
      }
    }

    if (this.y > height) {
      scene = 4;
    }
  }

  jump() {
    if (this.onGround) {
      this.velocityY = -10;
      this.onGround = false;
    }
  }

  show() {
    noStroke();
    fill(245, 145, 185);
    rect(this.x, this.y, this.w, this.h, 6);

    fill(50);
    ellipse(this.x + 7, this.y + 10, 3, 3);
    ellipse(this.x + 17, this.y + 10, 3, 3);
  }

  touches(m) {
    return (
      this.x < m.x + m.size &&
      this.x + this.w > m.x &&
      this.y < m.y + m.size &&
      this.y + this.h > m.y
    );
  }
}

class Memory {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 22;
    this.found = false;
  }

  show() {
    if (!this.found) {
      noStroke();
      fill(255, 210, 80);
      ellipse(
        this.x + this.size / 2,
        this.y + this.size / 2,
        this.size
      );
    }
  }
}

class Platform {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }

  show() {
    noStroke();
    fill(255);
    rect(this.x, this.y, this.w, this.h);
  }
}

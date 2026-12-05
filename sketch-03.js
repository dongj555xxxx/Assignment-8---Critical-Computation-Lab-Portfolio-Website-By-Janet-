
let startTime;
let petalCount = 0;

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
  startTime = millis();
}

function draw() {
  // sky
  background(150, 210, 255);

  // grass
  fill(100, 180, 90);
  noStroke();
  rect(0, 450, width, 150);

  let timePassed = millis() - startTime;

  // one petal every second
  petalCount = floor(timePassed / 1000);

  // Restart
  if (timePassed >= 14000) {
    startTime = millis();
    petalCount = 0;
  }

  // flower
  drawStem();
  drawFlower();
}

function drawStem() {
  // Stem
  stroke(60, 140, 70);
  strokeWeight(10);
  line(300, 450, 300, 300);

  // Leaf
  noStroke();
  fill(70, 160, 80);
  ellipse(275, 390, 70, 30);
}

function drawFlower() {
  push();
  translate(300, 300);

  noStroke();

  // Petals
  for (let i = 0; i < petalCount; i++) {
    push();

    let angle = TWO_PI / 12 * i;
    rotate(angle);

    fill(255, 120, 160);
    ellipse(0, -55, 45, 85);

    pop();
  }

  // Yellow flower center
  fill(255, 190, 50);
  ellipse(0, 0, 40, 40);

  // Small dots in the flower center
  fill(180, 120, 40);

  for (let i = 0; i < 8; i++) {
    let angle = TWO_PI / 8 * i;

    ellipse(
      cos(angle) * 12,
      sin(angle) * 12,
      4,
      4
    );
  }

  pop();
}

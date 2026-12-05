
let startTime;

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
  startTime = millis();
}

function draw() {
  // Background
  background(165, 205, 230);

  // Grass
  noStroke();
  fill(110, 155, 95);
  rect(0, 430, width, 170);

  // Sun
  fill(255, 220, 130);
  ellipse(490, 100, 85, 85);

  // Time cycle: 12 seconds growing + 2 seconds complete
  let elapsed = (millis() - startTime) / 1000;
  let cycleTime = elapsed % 14;
  let petalCount = min(floor(cycleTime) + 1, 12);

  // Stem
  stroke(65, 125, 75);
  strokeWeight(12);
  line(300, 330, 300, 490);

  // Leaves
  noStroke();
  fill(75, 145, 85);
  ellipse(265, 415, 75, 30);
  ellipse(335, 455, 75, 30);

  // Flower center
  let flowerX = 300;
  let flowerY = 270;
  let petalSize = 75;

  // Petals
  push();
  translate(flowerX, flowerY);

  for (let i = 0; i < petalCount; i++) {
    let angle = TWO_PI * i / 12;

    push();
    rotate(angle);
    noStroke();
    fill(245, 125, 175);
    ellipse(0, -petalSize * 0.65, 48, petalSize);
    pop();
  }

  // Center
  noStroke();
  fill(255, 205, 80);
  ellipse(0, 0, 65, 65);

  pop();

  // Small time indicator
  fill(40);
  textAlign(CENTER);
  textSize(18);
  text(petalCount + " / 12 PETALS", 300, 550);
}

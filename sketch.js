
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(155, 170, 180);

  // Ground
  noStroke();
  fill(110, 145, 95);
  ellipse(200, 390, 520, 180);

  // Buildings
  fill(190, 190, 180);
  rect(35, 95, 90, 170);
  rect(135, 65, 105, 200);
  rect(250, 115, 100, 150);

  fill(125, 135, 140);
  triangle(35, 95, 80, 55, 125, 95);
  triangle(135, 65, 187, 25, 240, 65);
  triangle(250, 115, 300, 75, 350, 115);

  // Windows
  fill(75, 100, 110);
  for (let x = 50; x < 115; x += 28) {
    for (let y = 120; y < 245; y += 38) {
      rect(x, y, 14, 20);
    }
  }

  for (let x = 150; x < 225; x += 30) {
    for (let y = 90; y < 245; y += 40) {
      rect(x, y, 16, 22);
    }
  }

  for (let x = 265; x < 340; x += 30) {
    for (let y = 140; y < 245; y += 38) {
      rect(x, y, 16, 20);
    }
  }

  // Trees
  for (let x of [55, 145, 270, 350]) {
    fill(90, 75, 55);
    rect(x - 5, 245, 10, 65);
    fill(55, 100, 65);
    ellipse(x, 235, 65, 65);
    ellipse(x - 18, 250, 45, 45);
    ellipse(x + 18, 250, 45, 45);
  }

  // Fence
  fill(225, 215, 190);
  for (let x = 15; x < 390; x += 25) {
    rect(x, 300, 5, 45);
  }
  rect(15, 310, 370, 5);
  rect(15, 330, 370, 5);

  // Bench
  push();
  translate(205, 315);
  fill(90, 65, 45);
  rect(-35, -12, 70, 8);
  rect(-35, 0, 70, 8);
  rect(-28, 8, 6, 25);
  rect(22, 8, 6, 25);
  pop();

  // Soft color overlay
  blendMode(MULTIPLY);
  fill(180, 150, 180, 35);
  rect(0, 0, width, height);
  blendMode(BLEND);
}


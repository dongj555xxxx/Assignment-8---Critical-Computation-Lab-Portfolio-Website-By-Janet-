
function setup() {
  let canvas = createCanvas(400, 600);
  canvas.parent("sketch-holder");
  noLoop();
}

function draw() {
  background(250, 247, 242);
  drawLowerBody(200, 360, 1);
  drawUpperBody(200, 180, 1);
  drawHead(200, 130, 1);
}

// HEAD
function drawHead(x, y, s) {
  push();
  translate(x, y);
  scale(s);
  noStroke();

  // spikes
  for (let i = 0; i < 18; i++) {
    let angle = TWO_PI / 18 * i;
    push();
    rotate(angle);
    fill(245, 125, 180);
    triangle(-12, -55, 12, -55, 0, -90);
    pop();
  }

  // Main face
  fill(245, 145, 190);
  ellipse(0, 0, 145, 130);

  // Inner face
  fill(248, 165, 200);
  ellipse(0, 5, 120, 105);

  // Eyes
  fill(255);
  ellipse(-27, -5, 30, 42);
  ellipse(27, -5, 30, 42);

  // Pupils
  fill(45, 35, 45);
  ellipse(-27, -5, 13, 25);
  ellipse(27, -5, 13, 25);

  // Mouth
  stroke(210, 100, 155);
  strokeWeight(2);
  line(-5, 25, 5, 25);
  pop();
}

// UPPER BODY
function drawUpperBody(x, y, s) {
  push();
  translate(x, y);
  scale(s);
  noStroke();

  // Green body
  fill(70, 120, 75);
  rect(-45, 0, 90, 190);

  // Left leaf arm
  fill(90, 150, 90);
  ellipse(-85, 75, 90, 40);

  // Right leaf arm
  ellipse(85, 75, 90, 40);

  // Body middle line
  fill(40, 80, 45);
  rect(-3, 0, 6, 190);

  // Purple buttons
  fill(180, 150, 210);
  ellipse(0, 55, 12, 12);
  ellipse(0, 95, 12, 12);
  ellipse(0, 135, 12, 12);
  pop();
}

// LOWER BODY
function drawLowerBody(x, y, s) {
  push();
  translate(x, y);
  scale(s);
  noStroke();

  // Red lower body
  fill(175, 0, 0);
  ellipse(0, 51, 184, 108);

  // Tail
  beginShape();
  vertex(32, 0);
  vertex(145, 66);
  vertex(166, 50);
  vertex(166, 119);
  vertex(0, 106);
  endShape(CLOSE);

  // Black legs
  fill(0);
  rect(-43, 96, 14, 87);
  rect(38, 108, 14, 75);

  // Left foot
  rect(-59, 180, 30, 6);
  rect(-36, 178, 23, 11);

  // Right foot
  rect(29, 180, 23, 6);
  rect(45, 178, 25, 11);
  pop();
}

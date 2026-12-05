
function setup() {
  let canvas = createCanvas(400, 600);
  canvas.parent("sketch-holder");
  noLoop();
}

function draw() {
  background(245, 238, 225);

  // Pink sea urchin head
  push();
  translate(200, 125);

  fill(235, 105, 175);
  noStroke();

  for (let i = 0; i < 18; i++) {
    let angle = TWO_PI * i / 18;
    push();
    rotate(angle);
    triangle(-12, -45, 12, -45, 0, -115);
    pop();
  }

  fill(245, 145, 195);
  ellipse(0, 0, 125, 125);

  // Face
  fill(35);
  ellipse(-25, -5, 9, 13);
  ellipse(25, -5, 9, 13);

  noFill();
  stroke(35);
  strokeWeight(3);
  arc(0, 18, 25, 18, 0, PI);
  pop();

  // Green upper body
  noStroke();
  fill(100, 165, 105);
  beginShape();
  vertex(145, 220);
  vertex(255, 220);
  vertex(275, 360);
  vertex(125, 360);
  endShape(CLOSE);

  // Leaf arms
  fill(80, 145, 90);
  ellipse(105, 285, 75, 32);
  ellipse(295, 285, 75, 32);

  // Red lower body
  fill(205, 75, 90);
  beginShape();
  vertex(125, 360);
  vertex(275, 360);
  vertex(250, 455);
  vertex(150, 455);
  endShape(CLOSE);

  // Black legs
  fill(35);
  rect(155, 455, 30, 95);
  rect(215, 455, 30, 95);

  // Feet
  ellipse(165, 550, 55, 22);
  ellipse(235, 550, 55, 22);
}


let faceSize = 1;
let eyeSize = 1;
let randomOffset = 0;

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("sketch-holder");
}

function draw() {
  background(255, 190, 215);

  let faceW = map(mouseX, 0, width, 120, 260, true) * faceSize;
  let faceH = map(mouseX, 0, width, 150, 280, true) * faceSize;
  let eyes = map(mouseY, 0, height, 12, 45, true) * eyeSize;

  let centerX = width / 2;
  let centerY = height / 2;

  // Face
  noStroke();
  fill(255, 230, 215);
  ellipse(centerX, centerY, faceW, faceH);

  // Eyes
  fill(30);
  ellipse(centerX - faceW * 0.22, centerY - 25, eyes, eyes * 1.2);
  ellipse(centerX + faceW * 0.22, centerY - 25, eyes, eyes * 1.2);

  // Cheeks
  fill(245, 140, 165, 150);
  ellipse(centerX - faceW * 0.3, centerY + 25, 35, 20);
  ellipse(centerX + faceW * 0.3, centerY + 25, 35, 20);

  // Mouth
  noFill();
  stroke(80, 40, 50);
  strokeWeight(3);
  let mouthSize = map(mouseY, 0, height, 10, 45, true);
  arc(centerX, centerY + 45, mouthSize + randomOffset, mouthSize, 0, PI);

  // Nose
  noStroke();
  fill(180, 100, 110);
  ellipse(centerX, centerY + 8, 7, 5);
}

function mousePressed() {
  faceSize = random(0.8, 1.2);
  eyeSize = random(0.7, 1.4);
  randomOffset = random(-15, 15);
}

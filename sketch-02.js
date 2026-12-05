
let faceSize;
let eyeSize;
let mouthSize;

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("sketch-holder");
}

function draw() {
  background(255, 170, 195);

  // face changes with mouseX
  faceSize = map(mouseX, 0, 400, 80, 320);

  // eyes change with mouseY
  eyeSize = map(mouseY, 0, 400, 10, 90);

  // mouth changes with face size
  mouthSize = map(faceSize, 80, 320, 20, 150);

  // face
  fill(255, 225, 200);
  stroke(0);
  strokeWeight(3);
  ellipse(200, 200, faceSize, faceSize);

  // eyes
  fill(255);

  ellipse(
    200 - faceSize * 0.23,
    190,
    eyeSize,
    eyeSize
  );

  ellipse(
    200 + faceSize * 0.23,
    190,
    eyeSize,
    eyeSize
  );

  // pupils
  fill(0);

  ellipse(
    200 - faceSize * 0.23,
    190,
    eyeSize * 0.45,
    eyeSize * 0.45
  );

  ellipse(
    200 + faceSize * 0.23,
    190,
    eyeSize * 0.45,
    eyeSize * 0.45
  );

  // eyebrows
  stroke(0);
  strokeWeight(3);

  line(
    200 - faceSize * 0.35,
    145,
    200 - faceSize * 0.20,
    145
  );

  line(
    200 + faceSize * 0.20,
    145,
    200 + faceSize * 0.35,
    145
  );

  // mouth
  if (mouthSize < 60) {
    line(185, 245, 215, 245);
  } else {
    fill(150, 60, 65);

    arc(
      200,
      240,
      mouthSize,
      mouthSize * 0.6,
      0,
      PI
    );
  }
}

// click to make a random face
function mousePressed() {
  faceSize = random(80, 320);
  eyeSize = random(10, 90);
}


function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("sketch-holder");
}

function draw() {
  background(155,170,180);
  fill(90,110,80);
  ellipse(200,400,530,300);
  fill(130,130,125);
  rect(40,165,55,60);
  rect(300,160,60,65);
  fill(105,105,105);
  triangle(295,160,330,135,365,160);
  fill(65,70,70)
  rect(0,220,400,50);
  fill(60,65,55);
  rect(25,150,8,80);
  rect(85,150,8,80);
  rect(145,150,8,80);
  rect(205,150,8,80);
  rect(265,150,8,80);
  rect(325,150,8,80);
  rect(385,150,8,80);
  fill(35,55,45);
  ellipse(30,155,65,60);
  ellipse(90,150,70,65);
  ellipse(150,155,65,60);
  ellipse(210,150,70,65);
  ellipse(270,155,65,60);
  ellipse(330,150,70,65);
  ellipse(390,155,65,60);
  push();
  translate(200,320);
  rotate(0.03);
  fill(75,65,55);
  rect(-40,0,80,8);
  rect(-25,-23,49,8);
  rect(-28,8,6,23);
  rect(22,8,6,23);
  pop();
  blendMode(MULTIPLY);
  fill(190,190,195,30);
  rect(0,0,400,400);
  blendMode(BLEND);
}

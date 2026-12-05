
function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
  noStroke();
}

function draw() {
  background(255);
  translate(width / 2, height / 2);
  let time = millis() * 0.001;

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 16; j++) {

      let angle = j * 0.4 + i * 0.35 + time * 0.5;
      let distance = (i + 2) * 22;
      let x = cos(angle) * distance;
      let y = sin(angle) * distance;

      if (j % 2 == 0) {
        fill(255, 105, 165);
      } else {
        fill(255, 185, 215);
      }

      let wave = sin(time * 2 + i * 0.5);
      let size;

      if (wave > 0) {
        size = 12 + wave * 10;
      } else {
        size = 12;
      }

      push();
      translate(x, y);
      rotate(angle + time * 0.3);
      ellipse(0, 0, size, size);
      pop();

    }
  }
}

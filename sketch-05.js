
let angleOffset = 0;

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
}

function draw() {
  background(15, 12, 25);

  translate(width / 2, height / 2);

  let t = millis() * 0.001;
  angleOffset += 0.008;

  noStroke();

  for (let ring = 1; ring <= 12; ring++) {
    let radius = ring * 22;

    for (let i = 0; i < 48; i++) {
      let angle = TWO_PI * i / 48 + angleOffset;
      let movement = sin(t * 2 + i * 0.3 + ring) * 12;

      let x = cos(angle) * (radius + movement);
      let y = sin(angle) * (radius + movement);

      let size = 5 + sin(t * 3 + i * 0.2 + ring) * 3;

      if (ring % 2 === 0) {
        fill(240, 65, 190);
      } else {
        fill(255, 160, 220);
      }

      ellipse(x, y, size, size);
    }
  }
}

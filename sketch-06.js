
let x = [125, 305, 485, 175, 365, 475, 105];
let y = [125, 175, 135, 340, 355, 490, 500];
let r = [58, 48, 42, 54, 46, 35, 30];

// WHOOP data
let recovery = [76, 30, 15, 68, 65, 79, 84];
let strain = [11.8, 12.1, 8.9, 11.2, 12.4, 11.8, 11.3];
let steps = [10074, 7757, 7011, 9375, 4750, 7559, 2016];
let hrv = [72, 42, 32, 67, 62, 68, 67];
let performance = [98, 72, 54, 84, 87, 88, 81];
let efficiency = [96, 95, 98, 98, 93, 94, 97];
let heartRate = [71, 76, 76, 71, 71, 69, 68];
let calories = [1797, 1593, 1297, 1630, 1669, 1748, 887];

// Convert data into 1–10 lines
function convertValue(v, maxValue) {
  return Math.max(1, Math.round(v / maxValue * 10));
}

let data = [];

for (let d = 0; d < 7; d++) {
  data[d] = [
    convertValue(recovery[d], 100),
    convertValue(strain[d], 21),
    convertValue(steps[d], 12000),
    convertValue(hrv[d], 100),
    convertValue(performance[d], 100),
    convertValue(efficiency[d], 100),
    convertValue(heartRate[d] - 50, 50),
    convertValue(calories[d], 2500)
  ];
}

// color
let colors = [
  [255, 166, 194], // Pink
  [255, 190, 150], // Orange
  [255, 218, 145], // Yellow
  [190, 220, 155], // Green
  [150, 225, 200], // light green
  [145, 215, 240], // Blue
  [165, 175, 255], // light blue
  [210, 170, 235]  // Purple
];

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
}

function draw() {
  background(0);

  for (let d = 0; d < 7; d++) {
    push();
    translate(x[d], y[d]);

    // Slowly rotate circle
    rotate(frameCount * 0.0015 * (d % 2 == 0 ? 1 : -1));

    for (let c = 0; c < 8; c++) {
      stroke(colors[c]);
      strokeWeight(2);

      for (let n = 0; n < data[d][c]; n++) {
        let a = TWO_PI * c / 8 + n * 0.045;

        line(
          cos(a) * (r[d] + 3),
          sin(a) * (r[d] + 3),
          cos(a) * (r[d] + 11),
          sin(a) * (r[d] + 11)
        );
      }
    }

    pop();
  }
}

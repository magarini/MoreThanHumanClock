let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Each sub-array contains the sentence's phrase for summer/positive and winter/opposite states, respectively
let poeticLines = [
  [
    "When in summer, I forget about the winter",
    "When in winter, I forget about the summer",
  ],
  [
    "When I'm happy, I forget about the blue",
    "When I'm sad, I forget about the yellow",
  ],
  [
    "When I'm in love, I forget that I was lonely",
    "When I'm lonely, I forget that I am loved",
  ],
  ["When I realize, I'm a bit forgetful", "When I remember, I feel alive"],
];

let angle = 0;
let slices = 12;
let radius = 300;
let centerX, centerY;

function setup() {
  let parentDiv = document.getElementById("monthWheel");
  let parentWidth = parentDiv.clientWidth;
  let parentHeight =parentDiv.clientHeight // or calculate dynamically if needed
  let canvas = createCanvas(parentWidth,parentHeight); // create a 400x400 canvas
  canvas.parent("monthWheel"); // append canvas to the div with id="myDiv"  angleMode(DEGREES);
  angleMode(DEGREES);
  textAlign(CENTER, CENTER);
  textSize(16);
  centerX = width / 2;
  centerY = height / 2;
}

function draw() {
  //   background(255);
  stroke("red");

  translate(centerX, centerY);
  drawWheel();
  drawCenter();
  //   drawPoetry();
}

function drawWheel() {
  for (let i = 0; i < slices; i++) {
    fill(i === getActiveMonthIndex() ? "rgb(255,190,190)" : "#white");
    let startAngle = i * (360 / slices) + angle;
    arc(
      0,
      0,
      radius * 2,
      radius * 2,
      startAngle,
      startAngle + 360 / slices,
      PIE
    );
    push();
    noStroke();
    fill(255);
    rotate(startAngle + 360 / slices / 2);
    translate(radius - 60, 0);
    rotate(90);
    fill("red");

    text(months[i], 0, 0);
    pop();
  }
}

function drawCenter() {
  fill("#0");
  ellipse(0, 0, 180, 180);
  noStroke();

  fill("red");
  textSize(24);
  text(months[getActiveMonthIndex()], 0, -20);
}

function getActiveMonthIndex() {
  let normalized = (360 - angle + 360 / slices / 2) % 360;
  return floor(normalized / (360 / slices));
}

// Determine if the month is "summer" (June to September inclusive)
function isSummer(monthIndex) {
  return monthIndex >= 5 && monthIndex <= 8;
}

function drawPoetry() {
  fill("red");
  textSize(20);
  textAlign(CENTER, TOP);
  let startY = 200;
  let lineHeight = 40;
  let active = getActiveMonthIndex();
  let summer = isSummer(active);
  for (let i = 0; i < poeticLines.length; i++) {
    let lineText = summer ? poeticLines[i][0] : poeticLines[i][1];
    text(lineText, 0, startY + i * lineHeight);
  }
}

function keyPressed() {
  if (keyCode === LEFT_ARROW) {
    angle -= 360 / slices;
  } else if (keyCode === RIGHT_ARROW) {
    angle += 360 / slices;
  }
}

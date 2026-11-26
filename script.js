const input = document.getElementById("heights");
const button = document.getElementById("calcBtn");
const errorBox = document.getElementById("error");
const resultBox = document.getElementById("result");
const tankBox = document.getElementById("tank");

const MAX_BARS = 30;
const MAX_HEIGHT = 20;

// Time: O(n), Space: O(n) because of the two extra arrays.
function calculateWater(heights) {
  const n = heights.length;
  const leftMax = [];
  const rightMax = [];
  const waterPerBar = [];
  let total = 0;

  // find the tallest bar on the left (including itself)
  leftMax[0] = heights[0];
  for (let i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
  }

  // same thing from the right side
  rightMax[n - 1] = heights[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
  }

  for (let i = 0; i < n; i++) {
    const water = Math.min(leftMax[i], rightMax[i]) - heights[i];
    waterPerBar.push(water);
    total = total + water;
  }

  return { total: total, waterPerBar: waterPerBar };
}

// checks the text and gives back either heights or an error message
function parseInput(text) {
  if (text.trim() === "") {
    return { error: "Please enter some numbers." };
  }

  const parts = text.split(",");
  if (parts.length > MAX_BARS) {
    return { error: "Too many bars. Max is " + MAX_BARS + "." };
  }

  const heights = [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i].trim();

    if (p === "") {
      return { error: "There is an empty item. Check your commas." };
    }
    // only digits allowed, so no negatives, decimals or letters
    if (!/^\d+$/.test(p)) {
      return { error: '"' + p + '" is not a whole number >= 0.' };
    }

    const num = Number(p);
    if (num > MAX_HEIGHT) {
      return { error: "Height " + num + " is too big. Max is " + MAX_HEIGHT + "." };
    }
    heights.push(num);
  }

  return { heights: heights };
}

function drawTank(heights, waterPerBar) {
  const size = 30; // size of one cell
  const ns = "http://www.w3.org/2000/svg";

  let maxH = 0;
  for (let i = 0; i < heights.length; i++) {
    if (heights[i] > maxH) {
      maxH = heights[i];
    }
  }
  // at least one row so the svg is not empty
  const rows = Math.max(maxH, 1);
  const cols = heights.length;

  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 " + cols * size + " " + rows * size);

  for (let c = 0; c < cols; c++) {
    // r = 0 is the bottom row
    for (let r = 0; r < rows; r++) {
      let color = "white";
      if (r < heights[c]) {
        color = "#ffff00";
      } else if (r < heights[c] + waterPerBar[c]) {
        color = "#00b0f0";
      }

      const cell = document.createElementNS(ns, "rect");
      cell.setAttribute("x", c * size);
      cell.setAttribute("y", (rows - 1 - r) * size);
      cell.setAttribute("width", size);
      cell.setAttribute("height", size);
      cell.setAttribute("fill", color);
      cell.setAttribute("stroke", "black");
      cell.setAttribute("stroke-width", 1);
      svg.appendChild(cell);
    }
  }

  // remove the old drawing first
  while (tankBox.firstChild) {
    tankBox.removeChild(tankBox.firstChild);
  }
  tankBox.appendChild(svg);
}

function calculate() {
  errorBox.textContent = "";

  const parsed = parseInput(input.value);
  if (parsed.error) {
    errorBox.textContent = parsed.error;
    resultBox.textContent = "";
    while (tankBox.firstChild) {
      tankBox.removeChild(tankBox.firstChild);
    }
    return;
  }

  const answer = calculateWater(parsed.heights);
  resultBox.textContent = "Output: " + answer.total + " Units";
  drawTank(parsed.heights, answer.waterPerBar);
}

button.addEventListener("click", calculate);
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    calculate();
  }
});

// show the example when the page opens
calculate();

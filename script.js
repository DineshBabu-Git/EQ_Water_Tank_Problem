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

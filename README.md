# Water Tank Problem

A small web app that works out how many units of water get trapped between
blocks (the "Trapping Rain Water" problem) and draws the tank as an SVG.
Built with plain HTML5, CSS3 and JavaScript (ES6), no libraries.

---

## How to run

Download the folder and open `index.html` in a browser. No install needed.

---

## Approach

For every bar I find the tallest bar on its left and on its right. Water on
top of that bar is `min(leftMax, rightMax) - height`. Adding it up for all
bars gives the total.

- Time complexity: O(n)
- Space complexity: O(n) (two extra arrays)

---

## Input rules

Comma separated whole numbers >= 0, Up to 30 bars, Height each up to 20.

---

## Sample inputs

| Input               | Output   |
| ------------------- | -------- |
| 0,4,0,0,0,6,0,6,4,0 | 18 Units |
| 3,0,2,0,4           | 7 Units  |
| 4,2,0,3,2,5         | 9 Units  |
| 1,2,3,4             | 0 Units  |
| 5                   | 0 Units  |

---

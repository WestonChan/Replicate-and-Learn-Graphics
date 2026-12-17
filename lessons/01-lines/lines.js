// Lesson 1: four attempts at drawing a line segment from (ax, ay) to (bx, by).
// Each one fixes a flaw of the one before. Follows tinyrenderer's
// "Bresenham's line drawing" chapter, translated from C++ to JavaScript.

// Attempt 1: walk a parameter t from 0 to 1 and plot the point at each step.
// Flaw: the step size (0.02 = 50 dots) has nothing to do with the line's
// length, so long lines get gaps and short lines waste work.
export function line1(ax, ay, bx, by, fb, color) {
  for (let t = 0; t < 1; t += 0.02) {
    const x = Math.round(ax + (bx - ax) * t);
    const y = Math.round(ay + (by - ay) * t);
    fb.set(x, y, color);
  }
}

// Attempt 2: step one pixel at a time along x, and work out y from x.
// Exactly one dot per column, so no gaps... for gentle slopes.
// Flaw: a steep line spans many rows but few columns, so it breaks
// into dashes.
export function line2(ax, ay, bx, by, fb, color) {
  if (ax > bx) { // always draw left to right
    [ax, bx] = [bx, ax];
    [ay, by] = [by, ay];
  }
  for (let x = ax; x <= bx; x++) {
    const t = (x - ax) / (bx - ax);
    const y = Math.round(ay + (by - ay) * t);
    fb.set(x, y, color);
  }
}

// Attempt 3: if the line is steep, swap x and y (transpose), draw a
// gentle line, and swap back when plotting. Now every line gets one
// dot per step along its LONGER axis. This one is correct.
export function line3(ax, ay, bx, by, fb, color) {
  const steep = Math.abs(ax - bx) < Math.abs(ay - by);
  if (steep) {
    [ax, ay] = [ay, ax];
    [bx, by] = [by, bx];
  }
  if (ax > bx) {
    [ax, bx] = [bx, ax];
    [ay, by] = [by, ay];
  }
  for (let x = ax; x <= bx; x++) {
    const t = (x - ax) / (bx - ax);
    const y = Math.round(ay + (by - ay) * t);
    if (steep) fb.set(y, x, color); // un-transpose
    else       fb.set(x, y, color);
  }
}

// Attempt 4 (Bresenham, 1962): same pixels as attempt 3, but with no
// division and no fractions in the loop. We keep an integer "error"
// that measures how far the ideal line has drifted from our current
// row, and bump y by one when it crosses the halfway mark.
// (All values are multiplied by 2*(bx-ax) so that "halfway" is an integer.)
export function line4(ax, ay, bx, by, fb, color) {
  const steep = Math.abs(ax - bx) < Math.abs(ay - by);
  if (steep) {
    [ax, ay] = [ay, ax];
    [bx, by] = [by, bx];
  }
  if (ax > bx) {
    [ax, bx] = [bx, ax];
    [ay, by] = [by, ay];
  }
  const dx = bx - ax;
  const dy = Math.abs(by - ay);
  const ystep = by > ay ? 1 : -1;
  let y = ay;
  let error = 0;
  for (let x = ax; x <= bx; x++) {
    if (steep) fb.set(y, x, color);
    else       fb.set(x, y, color);
    error += 2 * dy;
    if (error > dx) {
      y += ystep;
      error -= 2 * dx;
    }
  }
}

export const attempts = [line1, line2, line3, line4];

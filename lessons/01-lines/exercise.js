// YOUR TURN: write a line-drawing function without peeking at lines.js.
// Light up the pixels from (ax, ay) to (bx, by) with fb.set(x, y, color).
// Then open exercise.html: it compares your pixels with attempt 3.

export function myLine(ax, ay, bx, by, fb, color) {
  // TODO: replace this with your own line.
  fb.set(ax, ay, color);
  fb.set(bx, by, color);
}

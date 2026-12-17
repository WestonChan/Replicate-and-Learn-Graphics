// A framebuffer is just a block of memory: width * height pixels,
// 4 bytes each (red, green, blue, alpha). Everything we "render" in
// Part 1 is us writing numbers into this array by hand.
//
// Born in lesson 1. Plays the role of tinyrenderer's TGAImage.

export const BLACK  = [0, 0, 0];
export const WHITE  = [255, 255, 255];
export const RED    = [255, 0, 0];
export const GREEN  = [0, 255, 0];
export const BLUE   = [64, 128, 255];
export const YELLOW = [255, 200, 0];

export class Framebuffer {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.pixels = new Uint8ClampedArray(width * height * 4);
    this.clear(BLACK);
  }

  // Where pixel (x, y) lives in the array.
  // y = 0 is the BOTTOM row (math convention, same as tinyrenderer),
  // but memory starts at the TOP row, so we flip y here once and never
  // think about it again.
  index(x, y) {
    return ((this.height - 1 - y) * this.width + x) * 4;
  }

  set(x, y, color) {
    x = Math.trunc(x);
    y = Math.trunc(y);
    if (!(x >= 0 && x < this.width && y >= 0 && y < this.height)) return; // off-screen (or NaN): skip
    const i = this.index(x, y);
    this.pixels[i]     = color[0];
    this.pixels[i + 1] = color[1];
    this.pixels[i + 2] = color[2];
    this.pixels[i + 3] = 255;
  }

  get(x, y) {
    const i = this.index(x, y);
    return [this.pixels[i], this.pixels[i + 1], this.pixels[i + 2]];
  }

  clear(color) {
    for (let i = 0; i < this.pixels.length; i += 4) {
      this.pixels[i]     = color[0];
      this.pixels[i + 1] = color[1];
      this.pixels[i + 2] = color[2];
      this.pixels[i + 3] = 255;
    }
  }

  // Copy our array onto an HTML <canvas> so we can see it.
  // This is the ONLY place we touch the browser's drawing API:
  // no lines, no shapes, no WebGL. Just "here are my pixels".
  show(canvas) {
    canvas.width = this.width;
    canvas.height = this.height;
    const ctx = canvas.getContext('2d');
    ctx.putImageData(new ImageData(this.pixels, this.width, this.height), 0, 0);
  }
}

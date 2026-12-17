# Learning log

What each lesson teaches, so later lessons only build on things already
covered. Status: **new** = introduced in a lesson, not yet confirmed;
**known** = you already knew it (skip-worthy); **learned** = you worked
through it.

## Assumed before starting

To confirm. Mark anything here that is not actually familiar.

| Idea | Status |
| --- | --- |
| JavaScript basics: functions, arrays, loops, ES modules | ? |
| Typed arrays (`Uint8ClampedArray`) | ? |
| 2D coordinates, slope of a line | ? |
| Vectors (add, subtract, scale) | ? |

## Part 1: software rasterizer

### Lesson 1: drawing a line

| Idea | Status |
| --- | --- |
| Framebuffer: an image is an array of RGBA bytes | new |
| Origin at bottom-left; flipping y into memory order | new |
| Rasterization: math shape to set of pixels | new |
| Linear interpolation `a + (b - a) * t` | new |
| Stepping along the longer axis (steep lines, transpose) | new |
| Bresenham's algorithm: incremental integer error | new |
| `.obj` files: `v` and `f` lines, 1-based indices | new |
| Orthographic projection by dropping z | new |

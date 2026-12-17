# Learning log

What each lesson teaches, and how well each idea is understood, so later
lessons only build on solid ground.

Status values:
- **untested**: not yet checked
- **known**: shown in a quiz before the lesson (lesson part becomes a recap)
- **shaky**: partly right in a quiz; the lesson covers it in full
- **new**: not known; the lesson teaches it
- **learned**: passed a quiz after the lesson

Evidence links to the quiz record in [quizzes/](quizzes/).

## Prerequisites (lesson 0 if needed)

| Idea | Status | Evidence |
| --- | --- | --- |
| Coordinates on a 2D grid; slope of a line | untested | |
| Vectors: add, subtract, scale | untested | |
| Mapping a 2D grid to 1D memory (row-major layout) | untested | |
| Representing colour as numbers (RGB, bytes) | untested | |

## Part 1: software rasterizer

### Lesson 1: drawing a line

| Idea | Status | Evidence |
| --- | --- | --- |
| Framebuffer: an image is an array of RGBA bytes | untested | |
| Origin at bottom-left; flipping y into memory order | untested | |
| Rasterization: math shape to set of pixels | untested | |
| Linear interpolation `a + (b - a) * t` | untested | |
| Stepping along the longer axis (steep lines, transpose) | untested | |
| Bresenham's algorithm: incremental integer error | untested | |
| `.obj` files: `v` and `f` lines, 1-based indices | untested | |
| Orthographic projection by dropping z | untested | |

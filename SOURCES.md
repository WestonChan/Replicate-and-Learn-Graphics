# Sources and how they compare

No single course is "the" graphics course. The popular ones teach the same
pipeline from different heights. This repo uses **tinyrenderer as the spine**
(its lesson order) and, in every lesson, compares how the other sources
teach the same idea and where they disagree.

| Source | Level it works at | Language | What it's best at | What it hides |
| --- | --- | --- | --- | --- |
| [tinyrenderer](https://haqr.eu/tinyrenderer/) (Sokolov) | Software rasterizer, every pixel by hand | C++ | Shortest path to a full renderer you understand line by line | Little formal math; terse explanations |
| [Computer Graphics from Scratch](https://gabrielgambetta.com/computer-graphics-from-scratch/) (Gambetta) | Software raytracer *and* rasterizer | Pseudocode | Language-agnostic theory, gentle math, raytracing and rasterization side by side | Stops before textures-on-GPU and real engines |
| [Scratchapixel](https://scratchapixel.com/) | Software, math-heavy | C++ | Deep derivations (barycentrics, perspective-correct interpolation, matrices) | Long; easy to get lost in |
| [LearnOpenGL](https://learnopengl.com/) | GPU via OpenGL | C++ / GLSL | How the real GPU pipeline is driven: buffers, shaders, state | Rasterization, clipping and depth testing happen inside the driver |
| [Catlike Coding: Rendering](https://catlikecoding.com/unity/tutorials/rendering/) | GPU inside Unity | C# / HLSL | How an engine organises rendering: matrices, shaders, lighting models, render pipelines | Both the rasterizer and much of the GPU API |
| [GAMES101](https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html) (Lingqi Yan) | University lecture course | C++ assignments | Rigorous theory with lectures and exercises | Hours of lecture per topic |

## Other sources found while researching lessons

- [raw.org, Rasterization algorithms](https://raw.org/book/computer-graphics/rasterization-algorithms/): clear midpoint formulation of Bresenham (lesson 1).

## Plan

- **Part 1 (software):** tinyrenderer's order. Each lesson adds a
  "How other sources teach this" section, mainly Gambetta and Scratchapixel.
- **Part 2 (GPU):** Catlike Coding's Rendering order, with LearnOpenGL for
  the raw API, ported to WebGL2 so it runs in the browser. Each Part 2 lesson
  points back to the Part 1 lesson where you built that stage by hand.

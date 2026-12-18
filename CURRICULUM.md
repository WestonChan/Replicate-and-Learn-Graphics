# Curriculum

One path through the graphics pipeline (a draft; each lesson is re-researched
before it is built, see [PROCESS.md](PROCESS.md)), built by picking the best source for
each idea and ordering lessons so each one only needs what came before. The
order is a draft: it changes as quizzes show what is already known or what
needs more time. See [SOURCES.md](SOURCES.md) for what each source is like.

**Lead** = the source a lesson follows. **Compare** = sources the lesson's
"How other sources teach this" section draws on.

## Part 1: build the pipeline by hand

| # | Lesson | Lead | Compare | Why this order / this source |
| --- | --- | --- | --- | --- |
| 0 | Foundations: pixels, colour, vectors (only if the placement quiz shows gaps) | Gambetta, [Introductory Concepts](https://gabrielgambetta.com/computer-graphics-from-scratch/01-common-concepts.html) + [Linear Algebra](https://gabrielgambetta.com/computer-graphics-from-scratch/A0-linear-algebra.html) | Scratchapixel, Geometry | Everything later is vectors and arrays of pixels. Gambetta is the most gentle and language-free. |
| 1 | Drawing a line | Gambetta, [Lines](https://gabrielgambetta.com/computer-graphics-from-scratch/06-lines.html) (the idea), tinyrenderer, [Bresenham](https://haqr.eu/tinyrenderer/bresenham/) (the optimisation) | | Gambetta frames a line as "interpolate one value against another", and that one function returns in every later lesson. Tinyrenderer shows why Bresenham exists and that you should measure instead of assuming. |
| 2 | Filling a triangle | Scratchapixel, [Rasterization](https://scratchapixel.com/lessons/3d-basic-rendering/rasterization-practical-implementation/overview-rasterization-algorithm.html) (edge functions) | Gambetta, [Filled Triangles](https://gabrielgambetta.com/computer-graphics-from-scratch/07-filled-triangles.html) (scanlines); tinyrenderer, [Triangle rasterization](https://haqr.eu/tinyrenderer/rasterization/) | Teach both methods and compare them. Edge functions are what GPUs actually do, and they lead straight into barycentrics. |
| 3 | Barycentric coordinates: blending values across a triangle | tinyrenderer, [Barycentric coordinates](https://haqr.eu/tinyrenderer/barycentric/) | Gambetta, [Shaded Triangles](https://gabrielgambetta.com/computer-graphics-from-scratch/08-shaded-triangles.html); Scratchapixel | The single most reused idea in rasterization: colour, depth, normals and UVs all get interpolated this way. |
| 4 | Hidden surfaces: the z-buffer | tinyrenderer, [Hidden faces removal](https://haqr.eu/tinyrenderer/z-buffer/) | Gambetta, [Hidden Surface Removal](https://gabrielgambetta.com/computer-graphics-from-scratch/12-hidden-surface-removal.html) (also back-face culling) | Easy to see with the flat projection we already have, before cameras complicate depth. |
| 5 | Transforms as matrices | Catlike Coding, [Matrices](https://catlikecoding.com/unity/tutorials/rendering/part-1/) (theory only) | Gambetta, Linear Algebra; Scratchapixel, Geometry | Moved earlier than tinyrenderer puts it. Matrices are easier to learn on their own, before they are mixed up with cameras and perspective. Catlike builds them up one at a time (scale, rotate, translate, then combine), which is the clearest version. |
| 6 | Perspective projection | Gambetta, [Perspective Projection](https://gabrielgambetta.com/computer-graphics-from-scratch/09-perspective-projection.html) | tinyrenderer, [Naive camera](https://haqr.eu/tinyrenderer/camera-naive/) | Gambetta derives it from similar triangles with a picture. That's the most intuitive version. |
| 7 | A real camera: homogeneous coordinates, look-at, viewport | tinyrenderer, [Better camera](https://haqr.eu/tinyrenderer/camera/) | Scratchapixel, projection matrix; Gambetta, [Describing a Scene](https://gabrielgambetta.com/computer-graphics-from-scratch/10-describing-and-rendering-a-scene.html) | The full model → view → projection → viewport chain, using lesson 5's matrices. |
| 8 | Clipping | Gambetta, [Clipping](https://gabrielgambetta.com/computer-graphics-from-scratch/11-clipping.html) | | Tinyrenderer skips this. It explains why things break when an object is behind the camera. |
| 9 | Light and shading: normals, diffuse, specular | Gambetta, [Light](https://gabrielgambetta.com/computer-graphics-from-scratch/03-light.html) + [Shading](https://gabrielgambetta.com/computer-graphics-from-scratch/13-shading.html) | tinyrenderer, [Shading](https://haqr.eu/tinyrenderer/shading/); Catlike, The First Light | Gambetta explains the physics of light most plainly. Tinyrenderer adds the "shader" idea: vertex and fragment programs. |
| 10 | Textures and perspective-correct interpolation | Gambetta, [Textures](https://gabrielgambetta.com/computer-graphics-from-scratch/14-textures.html) | tinyrenderer, [More data](https://haqr.eu/tinyrenderer/textures/); Scratchapixel | Gambetta shows the warping bug you get without perspective correction, and why fixing it needs 1/z. |
| 11 | Normal mapping and tangent space | tinyrenderer, [Tangent space](https://haqr.eu/tinyrenderer/tangent/) | Catlike, Bumpiness | |
| 12 | Shadow mapping | tinyrenderer, [Shadow mapping](https://haqr.eu/tinyrenderer/shadow/) | Catlike, Shadows; LearnOpenGL, Shadow Mapping | |
| 13 | Ambient occlusion | tinyrenderer, [Ambient occlusion](https://haqr.eu/tinyrenderer/ssao/) | LearnOpenGL, SSAO | |
| 14 | Bonus: toon shading | tinyrenderer, [Toon shading](https://haqr.eu/tinyrenderer/toon/) | | |

## Part 2: the same pipeline on the GPU (WebGL2)

Follows Catlike Coding's Rendering order, using LearnOpenGL for the raw API
calls Unity hides. Each lesson maps a GPU feature back to the Part 1 lesson
where you built it by hand.

| # | Lesson | Lead | Maps back to |
| --- | --- | --- | --- |
| 15 | Hello GPU: buffers, the first triangle | LearnOpenGL, Hello Triangle | 2, 3 |
| 16 | Shaders as programs | Catlike, Shader Fundamentals; LearnOpenGL, Shaders | 9 |
| 17 | Transforms on the GPU | LearnOpenGL, Transformations + Coordinate Systems | 5, 6, 7 |
| 18 | Textures on the GPU | Catlike, Combining Textures; LearnOpenGL, Textures | 10 |
| 19 | Lighting on the GPU | Catlike, The First Light + Multiple Lights | 9 |
| 20 | Normal maps on the GPU | Catlike, Bumpiness | 11 |
| 21 | Shadows on the GPU | Catlike, Shadows; LearnOpenGL, Shadow Mapping | 12 |

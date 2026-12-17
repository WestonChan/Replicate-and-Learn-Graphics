# Graphics pipeline from scratch

A replicate-and-learn repo: rebuild the 3D graphics pipeline by hand in the
browser, one small step at a time, then move it onto the GPU.

- **Part 1: software rasterizer.** Plain JavaScript writing pixels into an
  array, following Dmitry Sokolov's [tinyrenderer](https://haqr.eu/tinyrenderer/)
  course (originally C++), the course most often recommended for learning
  how rasterization works.
- **Part 2: the same pipeline on the GPU** with WebGL2, following the
  lesson order of Catlike Coding's
  [Rendering](https://catlikecoding.com/unity/tutorials/rendering/) series
  (Unity) with [LearnOpenGL](https://learnopengl.com/) for the raw API.

Every lesson also compares how other well-known sources teach the same idea.
See [SOURCES.md](SOURCES.md) for the full comparison.

Each lesson only uses ideas from earlier lessons. New ideas are listed at the
end of each lesson and in [LEARNING_LOG.md](LEARNING_LOG.md).

## Viewing the lessons

Each lesson is an interactive page. Pages load the model files with `fetch`,
which browsers block for `file://` pages, so serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Layout

```
index.html            course map
lib/                  code shared by lessons; grows as lessons add pieces
  framebuffer.js      the pixel array (lesson 1)
  obj.js              .obj model parser (lesson 1)
lessons/NN-name/
  index.html          the interactive lesson
  *.js                the lesson's algorithms, shown live on the page
  exercise.html/.js   "your turn": write it yourself and check against the reference
models/               3D models (see models/CREDITS.md)
```

## Rules for this repo

- **Theory first, language second.** Each lesson explains the idea with
  math, diagrams and pseudocode; the JavaScript is only the vehicle that
  makes it run in a browser. What you learn should carry to any language
  or API.

- No graphics libraries and no browser drawing APIs in Part 1. The only
  browser call is `putImageData`, which copies our finished pixels to the
  screen, the same role tinyrenderer gives to writing a `.tga` file.
- No build step, no dependencies. Plain ES modules.

## Credits

The lesson sequence, algorithms and test triangle follow tinyrenderer by
Dmitry V. Sokolov (zlib license). Code here is an independent JavaScript
rewrite. Model credits are in `models/CREDITS.md`.

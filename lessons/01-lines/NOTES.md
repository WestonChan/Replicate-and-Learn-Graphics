# Lesson 1 notes: drawing a line

## Research (2026-12-18)

How the topic is usually taught, and what trips people up:

- **Gambetta, [Lines](https://gabrielgambetta.com/computer-graphics-from-scratch/06-lines.html):**
  builds one `Interpolate(i0, d0, i1, d1)` function ("a dependent value
  changing linearly with an independent one") and reuses it for lines,
  then triangle edges, shading and depth. Strongest framing for long-term
  carry-over, because the line is the first use of a tool you keep.
- **tinyrenderer, [Bresenham](https://haqr.eu/tinyrenderer/bresenham/):**
  four failing-then-fixed attempts; makes you *see* each flaw. Ends by
  benchmarking: Bresenham's speed advantage mostly doesn't hold on modern
  hardware. Good "measure, don't assume" lesson.
- **[raw.org, Rasterization algorithms](https://raw.org/book/computer-graphics/rasterization-algorithms/)
  and university slides (UCR CS130, Saarland CG):** explain Bresenham as the
  **midpoint test**: at each step there are only two candidate pixels; check
  which side of the line their midpoint falls on, using the *sign* of the
  implicit line equation F(x, y). This is clearer than "accumulated error"
  and it is the same sign-of-an-edge-function idea that triangle filling
  (lesson 2) uses. Worth teaching this way to set up lesson 2.
- Common confusions found:
  - pixels as squares vs. pixel centres as points; where (0, 0) is;
  - why one step per column fails for steep lines (slope > 1);
  - y = mx + b breaks for vertical lines: a reason to parametrise instead;
  - tie-breaking: when the line passes exactly halfway, the choice is
    arbitrary but must be consistent, or shared edges disagree. (Seen
    directly here: attempts 3 and 4 break ties differently on descending
    lines.)
  - lines look slightly uneven in brightness at non-45° angles. No pixel
    choice fixes that; antialiasing does (later topic).

## Approach (draft, pending placement quiz)

- Theory first, pseudocode before JavaScript.
- **Predict, then reveal:** before showing each attempt's output, ask what
  will go wrong.
- Keep tinyrenderer's four-attempt structure (it's the best "see the flaw"
  sequence), but name the shared tool as Gambetta does: *interpolation*.
- Teach Bresenham through the **midpoint / sign test**, with a demo that
  shows the two candidate pixels and the midpoint at each step, because that
  sets up edge functions in lesson 2.
- Add "How other sources teach this": Gambetta (interpolate), tinyrenderer
  (four attempts), midpoint formulation, and how GPUs actually draw lines
  (as thin rectangles of two triangles, so no Bresenham at all).

## Retrospective

To fill in after the check quiz.

// Wavefront .obj parser: the smallest version that works.
// Born in lesson 1. Later lessons will extend it (normals, texture coords).
//
// An .obj file is plain text. The two line types we need:
//   v  x y z        -> a vertex position
//   f  a/b/c d/e/f g/h/i  -> a triangle; the FIRST number of each group
//                         is a vertex index, counting from 1 (not 0!)

export function parseObj(text) {
  const verts = [];
  const faces = [];
  for (const line of text.split('\n')) {
    const parts = line.trim().split(/\s+/);
    if (parts[0] === 'v') {
      verts.push([Number(parts[1]), Number(parts[2]), Number(parts[3])]);
    } else if (parts[0] === 'f') {
      // "24/1/24" -> 24 -> 23 (shift to 0-based)
      faces.push(parts.slice(1, 4).map(group => Number(group.split('/')[0]) - 1));
    }
  }
  return { verts, faces };
}

export async function loadObj(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not load ${url}: ${res.status}`);
  return parseObj(await res.text());
}

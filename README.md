# Amer Karim — Similar Shapes and Scale Factors

Similarity as a working page: the scale factor between two similar shapes, a missing side from the factor, how the
area grows with the square of that factor and the volume with the cube, and whether two triangles really are
similar rather than only looking it.

Live page: <https://amerkarim996.github.io/Amer-Karim-Similar-Shapes/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The scale factor** k = second length ÷ the corresponding first length, with enlargement or reduction named,
  and the missing side worked out as k times its partner.
- **The area and volume factors**: k² and k³, applied to a given area and volume, which is the step where most
  marks are lost because the square is forgotten.
- **A similarity test for triangles**: the ratio of every pair of corresponding sides, with a plain yes or no, so a
  triangle that is only nearly similar is not passed as similar.
- **A similarity test for rectangles** from width and height, with the height ratio shown beside the width ratio.
- Refusals: a zero or negative length, a triangle that is not three lengths, a list that is not a list, and text
  where a number belongs.

## Worked cases

- 4 against 10 gives k = 2.5, so a side of 6 in the first shape is 15 in the second, the area grows 6.25 times and
  the volume 15.625 times.
- With k = 2, an area of 10 becomes 40 and a volume of 10 becomes 80.
- The triangles (3, 4, 5) and (6, 8, 10) are similar with k = 2; (3, 4, 5) against (6, 9, 10) are not, and the page
  shows the three ratios that disagree.

## What it does not do

No angles measured or compared, no congruence tests, no trigonometry on the triangles, and no drawing. The
similarity test is on the sides only, in the order they are given.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks the factor and the
enlargement flag in three cases, three missing sides, the area and volume factors at k = 2 and k = 3 with the
scaled results, a similar and a non-similar triangle with their ratios, rectangles both ways, a factor below one
that shrinks everything, every refusal, and that the file defines its global in a bare context with no module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, numbers isolated left to right.
- `test/similar.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.
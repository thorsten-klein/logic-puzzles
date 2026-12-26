// Choco Banana, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi5xLi4uLnExcTJxcXFxLnEuNjY2Li4uLi42Li4uLi5xLnExIiwicHJlc2V0IjoiMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Next-door numbers 26 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[8,1]] },
    // 2
    { hint: "Next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[14,2]] },
    // 3
    { hint: "Next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[7,2]] },
    // 4
    { hint: "Next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[9,2]] },
    // 5
    { hint: "Next-door numbers 26 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[10,1]] },
    // 6
    { hint: "Next-door numbers 2 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[16,2]] },
    // 7
    { hint: "Next-door numbers 2 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[11,2]] },
    // 8
    { hint: "Next-door numbers 26 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[20,1]] },
    // 9
    { hint: "Suppose E1 is a white cell.\nNow the area of the 2 at E2 can not get enough cells. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 10
    { hint: "Suppose D1 is a shaded cell.\nNow the shaded area at D1 can not become a rectangle. So D1 is a white cell.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose F1 is a shaded cell.\nNow the shaded area at E1 can not become a rectangle. So F1 is a white cell.",
      set: [[5,2]] },
    // 12
    { hint: "Suppose A3 is a shaded cell.\nNow the area of the 26 at A3 can not get enough cells. So A3 is a white cell.",
      set: [[12,2]] },
    // 13
    { hint: "Next-door numbers 26 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[18,1]] },
    // 14
    { hint: "Suppose B3 is a shaded cell.\nNow the area of the 26 at B3 can not get enough cells. So B3 is a white cell.",
      set: [[13,2]] },
    // 15
    { hint: "Next-door numbers 26 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[19,1]] },
    // 16
    { hint: "Suppose D3 is a shaded cell.\nNow the area of the 26 at C1 can not get enough cells. So D3 is a white cell.",
      set: [[15,2]] },
    // 17
    { hint: "Suppose F3 is a shaded cell.\nNow the white area at F1 is closed, but it is a rectangle. So F3 is a white cell.",
      set: [[17,2]] },
    // 18
    { hint: "Suppose C6 is a shaded cell.\nNow the area of the 26 at C6 can not get enough cells. So C6 is a white cell.",
      set: [[32,2]] },
    // 19
    { hint: "Next-door numbers 26 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[26,1]] },
    // 20
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[25,1]] },
    // 21
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[24,1]] },
    // 22
    { hint: "Suppose D4 is a shaded cell.\nNow the area of the 6 at A4 has too many cells. So D4 is a white cell.",
      set: [[21,2]] },
    // 23
    { hint: "Suppose D5 is a shaded cell.\nNow the shaded area at A4 can not become a rectangle. So D5 is a white cell.",
      set: [[27,2]] },
    // 24
    { hint: "Suppose A6 is a shaded cell.\nNow the shaded area at A4 can not become a rectangle. So A6 is a white cell.",
      set: [[30,2]] },
    // 25
    { hint: "Suppose B6 is a shaded cell.\nNow the shaded area at A4 can not become a rectangle. So B6 is a white cell.",
      set: [[31,2]] },
    // 26
    { hint: "Suppose D6 is a shaded cell.\nNow the area of the 26 at C1 can not get enough cells. So D6 is a white cell.",
      set: [[33,2]] },
    // 27
    { hint: "Suppose E6 is a shaded cell.\nNow the area of the 26 at E6 can not get enough cells. So E6 is a white cell.",
      set: [[34,2]] },
    // 28
    { hint: "Next-door numbers 26 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

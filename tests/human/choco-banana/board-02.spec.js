// Choco Banana, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLjJnLi4uZzFnZy5nZy5nZzYuNi4uLi42ZyJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nThen B2 and C1 are shaded cells, since next-door numbers 2 and 16 differ, so these cells are in different areas and have different colours.\nThen C2 is a white cell, since next-door numbers 16 and 1 differ, so these cells are in different areas and have different colours.\nThen C3 and D2 are shaded cells, since next-door numbers 1 and 16 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Next-door numbers 2 and 16 differ, so these cells are in different areas and have different colours.",
      set: [[6,2]] },
    // 3
    { hint: "Next-door numbers 2 and 16 differ, so these cells are in different areas and have different colours.",
      set: [[2,2]] },
    // 4
    { hint: "Next-door numbers 16 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[7,1]] },
    // 5
    { hint: "Next-door numbers 1 and 16 differ, so these cells are in different areas and have different colours.",
      set: [[12,2]] },
    // 6
    { hint: "Next-door numbers 1 and 16 differ, so these cells are in different areas and have different colours.",
      set: [[8,2]] },
    // 7
    { hint: "Suppose A1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 8
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 9
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 10
    { hint: "Suppose D5 is a white cell.\nThen E5 is a shaded cell, since next-door numbers 6 and 16 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 11
    { hint: "Next-door numbers 6 and 16 differ, so these cells are in different areas and have different colours.",
      set: [[24,2]] },
    // 12
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose E3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 14
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 15
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[18,1]] },
    // 16
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[13,2]] },
    // 17
    { hint: "Suppose B3 is a shaded cell.\nThen B4 is a white cell, since next-door numbers 16 and 6 differ, so these cells are in different areas and have different colours.\nThen A4 is a shaded cell, since next-door numbers 6 and 16 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 18
    { hint: "Next-door numbers 16 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[16,1]] },
    // 19
    { hint: "Next-door numbers 6 and 16 differ, so these cells are in different areas and have different colours.",
      set: [[15,2]] },
    // 20
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 21
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 22
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 23
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 24
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

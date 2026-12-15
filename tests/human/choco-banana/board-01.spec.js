// Choco Banana, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiLi4uLjNhYTIuYTFhYS5hLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a white cell, since next-door numbers 10 and 1 differ, so these cells are in different areas and have different colours.\nThen D2 is a white cell, since next-door numbers 10 and 2 differ, so these cells are in different areas and have different colours.\nThen D3 is a shaded cell, since next-door numbers 2 and 10 differ, so these cells are in different areas and have different colours.\nThen C4 and B3 are shaded cells, since next-door numbers 1 and 10 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[6,2]] },
    // 2
    { hint: "Next-door numbers 10 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[10,1]] },
    // 3
    { hint: "Next-door numbers 10 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[7,1]] },
    // 4
    { hint: "Next-door numbers 2 and 10 differ, so these cells are in different areas and have different colours.",
      set: [[11,2]] },
    // 5
    { hint: "Next-door numbers 1 and 10 differ, so these cells are in different areas and have different colours.",
      set: [[14,2]] },
    // 6
    { hint: "Next-door numbers 1 and 10 differ, so these cells are in different areas and have different colours.",
      set: [[9,2]] },
    // 7
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 8
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 9
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[12,2]] },
    // 10
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[13,2]] },
    // 11
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[15,2]] },
    // 12
    { hint: "Suppose A2 is a white cell.\nThen B2 is a shaded cell, since next-door numbers 3 and 10 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[4,1]] },
    // 13
    { hint: "Next-door numbers 3 and 10 differ, so these cells are in different areas and have different colours.",
      set: [[5,2]] },
    // 14
    { hint: "Suppose A1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 15
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 16
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

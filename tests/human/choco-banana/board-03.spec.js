// Choco Banana, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4uMS4uLi4yLjFxLi5xLnEucXExcTQ0MXEucS4ucS4uLnEuIn19',
  steps: [
    // 1
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a white cell, since next-door numbers 26 and 1 differ, so these cells are in different areas and have different colours.\nThen A6 and B5 are shaded cells, since next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 2
    { hint: "Next-door numbers 26 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[24,1]] },
    // 3
    { hint: "Next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[30,2]] },
    // 4
    { hint: "Next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[25,2]] },
    // 5
    { hint: "Suppose B6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 6
    { hint: "Suppose C2 is a white cell.\nThen C3 is a shaded cell, since next-door numbers 2 and 26 differ, so these cells are in different areas and have different colours.\nThen C4 is a white cell, since next-door numbers 26 and 1 differ, so these cells are in different areas and have different colours.\nThen B4 and D4 are shaded cells, since next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.\nThen E4 is a white cell, since next-door numbers 26 and 4 differ, so these cells are in different areas and have different colours.\nThen E3 is a shaded cell, since next-door numbers 4 and 26 differ, so these cells are in different areas and have different colours.\nThen E2 is a white cell, since next-door numbers 26 and 1 differ, so these cells are in different areas and have different colours.\nThen F2 is a shaded cell, since next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 7
    { hint: "Next-door numbers 2 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[14,2]] },
    // 8
    { hint: "Next-door numbers 26 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[20,1]] },
    // 9
    { hint: "Next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[19,2]] },
    // 10
    { hint: "Next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[21,2]] },
    // 11
    { hint: "Next-door numbers 26 and 4 differ, so these cells are in different areas and have different colours.",
      set: [[22,1]] },
    // 12
    { hint: "Next-door numbers 4 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[16,2]] },
    // 13
    { hint: "Next-door numbers 26 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[10,1]] },
    // 14
    { hint: "Next-door numbers 1 and 26 differ, so these cells are in different areas and have different colours.",
      set: [[11,2]] },
    // 15
    { hint: "Suppose E1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 16
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 17
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 18
    { hint: "Suppose F3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 19
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 20
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 21
    { hint: "Suppose C5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[26,2]] },
    // 22
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 23
    { hint: "Suppose E6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 24
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 25
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[28,1]] },
    // 26
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 27
    { hint: "Suppose D6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[33,2]] },
    // 28
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[35,2]] },
    // 29
    { hint: "Suppose C1 is a shaded cell.\nThen D2 is a shaded cell, since shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 30
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 31
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

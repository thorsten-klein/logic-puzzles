// Choco Banana, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiLi4uLnoxei4uei4uei4uLjY2Li4yLjYuNi4uei56Li4uLjIyei4uMS56Mi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E1 is a shaded cell.\nThen F1 is a white cell, since next-door numbers 35 and 1 differ, so these cells are in different areas and have different colours.\nThen F2 and G1 are shaded cells, since next-door numbers 1 and 35 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 2
    { hint: "Next-door numbers 35 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[5,1]] },
    // 3
    { hint: "Next-door numbers 1 and 35 differ, so these cells are in different areas and have different colours.",
      set: [[12,2]] },
    // 4
    { hint: "Next-door numbers 1 and 35 differ, so these cells are in different areas and have different colours.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose G2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 6
    { hint: "Suppose G3 is a white cell.\nThen G4 is a shaded cell, since next-door numbers 2 and 35 differ, so these cells are in different areas and have different colours.\nThen G5 is a white cell, since next-door numbers 35 and 2 differ, so these cells are in different areas and have different colours.\nThen G6 is a shaded cell, since next-door numbers 2 and 35 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a shaded cell.",
      set: [[20,1]] },
    // 7
    { hint: "Next-door numbers 2 and 35 differ, so these cells are in different areas and have different colours.",
      set: [[27,2]] },
    // 8
    { hint: "Next-door numbers 35 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[34,1]] },
    // 9
    { hint: "Next-door numbers 2 and 35 differ, so these cells are in different areas and have different colours.",
      set: [[41,2]] },
    // 10
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[19,1]] },
    // 11
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 12
    { hint: "Suppose E3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[17,1]] },
    // 14
    { hint: "Suppose F4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 15
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[33,1]] },
    // 16
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[25,2]] },
    // 17
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[24,1]] },
    // 18
    { hint: "Suppose E5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[32,2]] },
    // 19
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 20
    { hint: "Suppose D6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[38,2]] },
    // 21
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 22
    { hint: "Suppose D7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[45,2]] },
    // 23
    { hint: "Suppose E7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a white cell.",
      set: [[46,2]] },
    // 24
    { hint: "Suppose F7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a white cell.",
      set: [[47,2]] },
    // 25
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a white cell, since next-door numbers 35 and 6 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 26
    { hint: "Next-door numbers 35 and 6 differ, so these cells are in different areas and have different colours.",
      set: [[16,1]] },
    // 27
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[23,1]] },
    // 28
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 29
    { hint: "Suppose B4 is a white cell.\nThen B5 is a shaded cell, since next-door numbers 6 and 35 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[22,1]] },
    // 30
    { hint: "Next-door numbers 6 and 35 differ, so these cells are in different areas and have different colours.",
      set: [[29,2]] },
    // 31
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[15,1]] },
    // 32
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 33
    { hint: "Suppose A3 is a shaded cell.\nThen A4 is a shaded cell, since shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[14,2]] },
    // 34
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 35
    { hint: "Suppose C5 is a shaded cell.\nThen D5 is a shaded cell, since shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[30,2]] },
    // 36
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 37
    { hint: "Suppose A6 is a white cell.\nThen B6 is a shaded cell, since next-door numbers 2 and 35 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[35,1]] },
    // 38
    { hint: "Next-door numbers 2 and 35 differ, so these cells are in different areas and have different colours.",
      set: [[36,2]] },
    // 39
    { hint: "Suppose B7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[43,2]] },
    // 40
    { hint: "Suppose A7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a shaded cell.",
      set: [[42,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

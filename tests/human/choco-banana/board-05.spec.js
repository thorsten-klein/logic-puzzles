// Choco Banana, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('choco-banana', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2hvY28tYmFuYW5hIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiLjEuLi4uLi4zLjEuejEuLi4uei4uLi4uLi4yLi56Li4uLi4uLjEuLjMzLi4uLi4zNS4uLi4uLnoxNS4uLjZ6LiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A6 is a white cell.\nThen A7 is a shaded cell, since next-door numbers 3 and 5 differ, so these cells are in different areas and have different colours.\nThen A8 is a white cell, since next-door numbers 5 and 1 differ, so these cells are in different areas and have different colours.\nThen B8 is a shaded cell, since next-door numbers 1 and 5 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[40,1]] },
    // 2
    { hint: "Next-door numbers 3 and 5 differ, so these cells are in different areas and have different colours.",
      set: [[48,2]] },
    // 3
    { hint: "Next-door numbers 5 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[56,1]] },
    // 4
    { hint: "Next-door numbers 1 and 5 differ, so these cells are in different areas and have different colours.",
      set: [[57,2]] },
    // 5
    { hint: "Suppose B7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[49,2]] },
    // 6
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[41,1]] },
    // 7
    { hint: "Suppose A5 is a shaded cell.\nThen B5 is a shaded cell, since shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[32,2]] },
    // 8
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[33,2]] },
    // 9
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[42,1]] },
    // 10
    { hint: "Suppose C5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[34,2]] },
    // 11
    { hint: "Suppose D6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[43,2]] },
    // 12
    { hint: "Suppose C7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[50,2]] },
    // 13
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[51,1]] },
    // 14
    { hint: "Suppose C8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a white cell.",
      set: [[58,2]] },
    // 15
    { hint: "Suppose D8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a shaded cell.",
      set: [[59,1]] },
    // 16
    { hint: "Suppose C2 is a white cell.\nThen C3 is a shaded cell, since next-door numbers 1 and 35 differ, so these cells are in different areas and have different colours.\nThen C4 is a white cell, since next-door numbers 35 and 2 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[10,1]] },
    // 17
    { hint: "Next-door numbers 1 and 35 differ, so these cells are in different areas and have different colours.",
      set: [[18,2]] },
    // 18
    { hint: "Next-door numbers 35 and 2 differ, so these cells are in different areas and have different colours.",
      set: [[26,1]] },
    // 19
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 20
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 21
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 22
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 23
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[8,2]] },
    // 24
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[9,2]] },
    // 25
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[11,2]] },
    // 26
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[16,1]] },
    // 27
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[17,1]] },
    // 28
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[19,2]] },
    // 29
    { hint: "Suppose A4 is a shaded cell.\nThen B4 is a shaded cell, since shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[24,2]] },
    // 30
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[25,2]] },
    // 31
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[27,1]] },
    // 32
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[28,2]] },
    // 33
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[35,2]] },
    // 34
    { hint: "Suppose E2 is a shaded cell.\nThen F2 is a white cell, since next-door numbers 35 and 1 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[12,2]] },
    // 35
    { hint: "Next-door numbers 35 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[13,1]] },
    // 36
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 37
    { hint: "Suppose G2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 38
    { hint: "Suppose F3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[21,2]] },
    // 39
    { hint: "Suppose F4 is a shaded cell.\nThen F5 is a white cell, since next-door numbers 35 and 1 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[29,2]] },
    // 40
    { hint: "Next-door numbers 35 and 1 differ, so these cells are in different areas and have different colours.",
      set: [[37,1]] },
    // 41
    { hint: "Suppose E5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[36,2]] },
    // 42
    { hint: "Suppose G5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a white cell.",
      set: [[38,2]] },
    // 43
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[45,2]] },
    // 44
    { hint: "Suppose H6 is a white cell.\nThen H7 is a shaded cell, since next-door numbers 3 and 35 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a shaded cell.",
      set: [[47,1]] },
    // 45
    { hint: "Next-door numbers 3 and 35 differ, so these cells are in different areas and have different colours.",
      set: [[55,2]] },
    // 46
    { hint: "Suppose F8 is a white cell.\nThen G8 is a shaded cell, since next-door numbers 6 and 35 differ, so these cells are in different areas and have different colours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a shaded cell.",
      set: [[61,1]] },
    // 47
    { hint: "Next-door numbers 6 and 35 differ, so these cells are in different areas and have different colours.",
      set: [[62,2]] },
    // 48
    { hint: "Suppose G7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a white cell.",
      set: [[54,2]] },
    // 49
    { hint: "Suppose H5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a shaded cell.",
      set: [[39,1]] },
    // 50
    { hint: "Suppose G6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[46,2]] },
    // 51
    { hint: "Suppose H4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a shaded cell.",
      set: [[31,1]] },
    // 52
    { hint: "Suppose H3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H3 must be a white cell.",
      set: [[23,2]] },
    // 53
    { hint: "Suppose G4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a white cell.",
      set: [[30,2]] },
    // 54
    { hint: "Suppose E7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a shaded cell.",
      set: [[52,1]] },
    // 55
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[60,1]] },
    // 56
    { hint: "Shaded areas are rectangles. Three shaded cells in a 2×2 block need the fourth.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

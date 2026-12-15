// Kuroclone, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDQwNDA0MDQwNTA1MDUwNTA0MDQwNDA0MDUwNTA2MDYwNzA0MDQwMDAwMDAwNjA2MDcwNzA3MDcwMDAwMDYwNjA3MDcwNzA3MDAwMDA2MDYwNzAzMDcwNzAxMDEwMjAyMDMwMzAzMDEwMTAxMDEwMjAzMDMwMzAxMDEwMTAyMDIiLCJuIjoiMjIsMCwwLDAsMCwwLDAsMjIsMCwwLDAsMjEsMCwxMSwwLDAsMCwwLDAsMCwxNCwwLDAsMjIsMCwwLDAsMTMsMTIsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDExLDEyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMzMsMCwwLDExLDAsMCwwLDAsMCwwLDMxLDAifX0',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[8,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[15,1]] },
    // 3
    { hint: "Shaded cells in different rooms never touch.",
      set: [[16,2]] },
    // 4
    { hint: "The arrow points to a shaded cell.",
      set: [[3,1]] },
    // 5
    { hint: "Shaded cells in different rooms never touch.",
      set: [[4,2]] },
    // 6
    { hint: "The arrow points to a shaded cell.",
      set: [[5,1]] },
    // 7
    { hint: "The arrow points to a shaded cell.",
      set: [[21,1]] },
    // 8
    { hint: "Shaded cells in different rooms never touch.",
      set: [[22,2]] },
    // 9
    { hint: "The arrow points to a shaded cell.",
      set: [[31,1]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[26,1]] },
    // 11
    { hint: "Shaded cells in different rooms never touch.",
      set: [[18,2]] },
    // 12
    { hint: "The arrow points to a shaded cell.",
      set: [[36,1]] },
    // 13
    { hint: "Shaded cells in different rooms never touch.",
      set: [[35,2]] },
    // 14
    { hint: "Shaded cells in different rooms never touch.",
      set: [[44,2]] },
    // 15
    { hint: "The arrow points to a shaded cell.",
      set: [[32,1]] },
    // 16
    { hint: "The arrow points to a shaded cell.",
      set: [[49,1]] },
    // 17
    { hint: "The arrow points to a shaded cell.",
      set: [[51,1]] },
    // 18
    { hint: "Shaded cells in different rooms never touch.",
      set: [[43,2]] },
    // 19
    { hint: "Shaded cells in different rooms never touch.",
      set: [[50,2]] },
    // 20
    { hint: "The arrow points to a shaded cell.",
      set: [[47,1]] },
    // 21
    { hint: "Shaded cells in different rooms never touch.",
      set: [[39,2]] },
    // 22
    { hint: "The arrow points to a shaded cell.",
      set: [[54,1]] },
    // 23
    { hint: "Shaded cells in different rooms never touch.",
      set: [[46,2]] },
    // 24
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 25
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 26
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[9,1]] },
    // 27
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[10,2]] },
    // 28
    { hint: "Suppose G2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a shaded cell.",
      set: [[14,1]] },
    // 29
    { hint: "Shaded cells in different rooms never touch.",
      set: [[6,2]] },
    // 30
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[12,1]] },
    // 31
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[24,2]] },
    // 32
    { hint: "Suppose G4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a shaded cell.",
      set: [[30,1]] },
    // 33
    { hint: "Shaded cells in different rooms never touch.",
      set: [[29,2]] },
    // 34
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[33,2]] },
    // 35
    { hint: "Suppose C5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[34,2]] },
    // 36
    { hint: "Suppose A7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[48,2]] },
    // 37
    { hint: "Suppose F7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[53,1]] },
    // 38
    { hint: "Suppose B8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a white cell.",
      set: [[57,2]] },
    // 39
    { hint: "Suppose D8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a shaded cell.",
      set: [[59,1]] },
    // 40
    { hint: "Shaded cells in different rooms never touch.",
      set: [[58,2]] },
    // 41
    { hint: "Suppose A8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a shaded cell.",
      set: [[56,1]] },
    // 42
    { hint: "Suppose E8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E8 must be a shaded cell.",
      set: [[60,1]] },
    // 43
    { hint: "Suppose F8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a white cell.",
      set: [[61,2]] },
    // 44
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[45,1]] },
    // 45
    { hint: "Shaded cells in different rooms never touch.",
      set: [[37,2]] },
    // 46
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[19,2]] },
    // 47
    { hint: "Suppose G5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a white cell.",
      set: [[38,2]] },
    // 48
    { hint: "Suppose H8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H8 must be a shaded cell.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

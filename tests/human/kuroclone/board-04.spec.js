// Kuroclone, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDMwMjAyMDIwMjA1MDUwMzAyMDIwMjA1MDUwNTAzMDMwMjAyMDUwNTA1MDMwMzAzMDQwNDAxMDUwMDAwMDAwNDA0MDEwNTAwMDAwMDAwMDEwMTA1MDAwMDAwMDAwMDAxMDEiLCJuIjoiMCwxMywwLDAsMCwxMiwwLDAsMCwwLDAsMCwwLDExLDEyLDAsMCwyMywwLDAsMCwwLDAsMCwwLDAsMCwwLDIyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMTQsMCwxMiwwLDAsMCwyMSwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[12,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[6,1]] },
    // 4
    { hint: "The arrow points to a shaded cell.",
      set: [[21,1]] },
    // 5
    { hint: "The arrow points to a shaded cell.",
      set: [[16,1]] },
    // 6
    { hint: "Shaded cells in different rooms never touch.",
      set: [[15,2]] },
    // 7
    { hint: "Shaded cells in different rooms never touch.",
      set: [[23,2]] },
    // 8
    { hint: "The arrow points to a shaded cell.",
      set: [[35,1]] },
    // 9
    { hint: "The arrow points to a shaded cell.",
      set: [[40,1]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[48,1]] },
    // 11
    { hint: "The arrow points to a shaded cell.",
      set: [[38,1]] },
    // 12
    { hint: "Shaded cells in different rooms never touch.",
      set: [[31,2]] },
    // 13
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[9,1]] },
    // 14
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 15
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[37,1]] },
    // 16
    { hint: "Suppose C5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[30,2]] },
    // 17
    { hint: "Suppose B6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[36,2]] },
    // 18
    { hint: "Suppose A7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a shaded cell.",
      set: [[42,1]] },
    // 19
    { hint: "Suppose B7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[43,2]] },
    // 20
    { hint: "Suppose C7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[44,2]] },
    // 21
    { hint: "Suppose A2 is a shaded cell.\nThen B2 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 22
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 23
    { hint: "Suppose D2 is a shaded cell.\nThen E2 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 24
    { hint: "Suppose E2 is a shaded cell.\nThen E1 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 25
    { hint: "Suppose F3 is a shaded cell.\nThen F4 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[19,2]] },
    // 26
    { hint: "Suppose E3 is a shaded cell.\nThen E4 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 27
    { hint: "Suppose B4 is a shaded cell.\nThen B5 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[22,2]] },
    // 28
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 29
    { hint: "Suppose E7 is a shaded cell.\nThen F7 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a white cell.",
      set: [[46,2]] },
    // 30
    { hint: "Suppose F7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a white cell.",
      set: [[47,2]] },
    // 31
    { hint: "Suppose F5 is a shaded cell.\nThen E5 and G5 are white cells, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[33,2]] },
    // 32
    { hint: "Suppose F4 is a shaded cell.\nThen E4 and G4 are white cells, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 33
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 34
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 35
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[24,1]] },
    // 36
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

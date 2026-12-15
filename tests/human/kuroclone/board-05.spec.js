// Kuroclone, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDYwMzAzMDMwMzA0MDcwNzA2MDYwNjAzMDMwNDA3MDcwNjA2MDYwMzAwMDQwNzA3MDUwNTA1MDMwMDAwMDcwNzA1MDUwMjAyMDAwMDA3MDcwMjAyMDIwMjAwMDEwMTA3MDIwMjAyMDIwMDAxMDEwNzAyMDIwMjAyMDAwMDAxMDciLCJuIjoiMCwwLDE0LDAsMCwwLDE0LDAsMCwwLDAsMCwwLDAsMCwwLDExLDEyLDAsMCwxMywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDE0LDAsMTEsMTQsMCwwLDExLDE0LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[7,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[8,1]] },
    // 4
    { hint: "The arrow points to a shaded cell.",
      set: [[25,1]] },
    // 5
    { hint: "The arrow points to a shaded cell.",
      set: [[19,1]] },
    // 6
    { hint: "Shaded cells in different rooms never touch.",
      set: [[18,2]] },
    // 7
    { hint: "The arrow points to a shaded cell.",
      set: [[44,1]] },
    // 8
    { hint: "The arrow points to a shaded cell.",
      set: [[37,1]] },
    // 9
    { hint: "Shaded cells in different rooms never touch.",
      set: [[38,2]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[47,1]] },
    // 11
    { hint: "The arrow points to a shaded cell.",
      set: [[41,1]] },
    // 12
    { hint: "Shaded cells in different rooms never touch.",
      set: [[33,2]] },
    // 13
    { hint: "The arrow points to a shaded cell.",
      set: [[51,1]] },
    // 14
    { hint: "Shaded cells in different rooms never touch.",
      set: [[52,2]] },
    // 15
    { hint: "Suppose H2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a white cell.",
      set: [[15,2]] },
    // 16
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[24,2]] },
    // 17
    { hint: "Suppose H5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a white cell.",
      set: [[39,2]] },
    // 18
    { hint: "Suppose C6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[42,2]] },
    // 19
    { hint: "Suppose A1 is a shaded cell.\nThen B1 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 20
    { hint: "Suppose E1 is a shaded cell.\nThen F1 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 21
    { hint: "Suppose B2 is a shaded cell.\nThen B1 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[9,2]] },
    // 22
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[10,1]] },
    // 23
    { hint: "Shaded cells in different rooms never touch.",
      set: [[11,2]] },
    // 24
    { hint: "Suppose E5 is a shaded cell.\nThen D5 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[36,2]] },
    // 25
    { hint: "Suppose A6 is a shaded cell.\nThen A5 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[40,2]] },
    // 26
    { hint: "Suppose H7 is a shaded cell.\nThen G7 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a white cell.",
      set: [[55,2]] },
    // 27
    { hint: "Suppose D8 is a shaded cell.\nThen E8 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a white cell.",
      set: [[59,2]] },
    // 28
    { hint: "Suppose H8 is a shaded cell.\nThen G8 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H8 must be a white cell.",
      set: [[63,2]] },
    // 29
    { hint: "Suppose C4 is a shaded cell.\nThen D4 and C5 are white cells, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[26,2]] },
    // 30
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[32,1]] },
    // 31
    { hint: "Suppose D4 is a shaded cell.\nThen E4 and D5 are white cells, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[27,2]] },
    // 32
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 33
    { hint: "Suppose E2 is a shaded cell.\nThen F2 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[12,2]] },
    // 34
    { hint: "Suppose F4 is a shaded cell.\nThen F3 and G4 are white cells, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[29,2]] },
    // 35
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[28,2]] },
    // 36
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 37
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[21,1]] },
    // 38
    { hint: "Shaded cells in different rooms never touch.",
      set: [[22,2]] },
    // 39
    { hint: "Suppose F2 is a shaded cell.\nThen G2 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[13,2]] },
    // 40
    { hint: "Suppose G2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 41
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[53,1]] },
    // 42
    { hint: "Shaded cells in different rooms never touch.",
      set: [[61,2]] },
    // 43
    { hint: "Suppose E8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E8 must be a white cell.",
      set: [[60,2]] },
    // 44
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

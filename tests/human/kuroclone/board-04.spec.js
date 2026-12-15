// Kuroclone, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDAwMDA1MDUwNTA1MDMwMDAyMDUwNTA1MDMwMzAwMDIwNTAzMDMwMzAzMDIwMjAyMDIwMzAzMDMwMjAyMDIwMTAxMDMwMzA0MDQwNDAxMDEwMTAxMDQwNDA0MDQwMTAxMDEiLCJuIjoiMCwwLDAsMCwwLDEzLDAsMTEsMCwwLDAsMCwwLDIyLDAsMTIsMCwxMSwwLDAsMCwwLDAsMCwwLDAsMCwyMiwwLDAsMCwxMywwLDAsMCwwLDEzLDAsMCwwLDAsMCwwLDAsMCwxMywxMSwwLDEzIn19',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[4,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[0,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[20,1]] },
    // 4
    { hint: "The arrow points to a shaded cell.",
      set: [[22,1]] },
    // 5
    { hint: "The arrow points to a shaded cell.",
      set: [[10,1]] },
    // 6
    { hint: "The arrow points to a shaded cell.",
      set: [[34,1]] },
    // 7
    { hint: "The arrow points to a shaded cell.",
      set: [[30,1]] },
    // 8
    { hint: "Shaded cells in different rooms never touch.",
      set: [[37,2]] },
    // 9
    { hint: "Shaded cells in different rooms never touch.",
      set: [[41,2]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[35,1]] },
    // 11
    { hint: "Shaded cells in different rooms never touch.",
      set: [[28,2]] },
    // 12
    { hint: "The arrow points to a shaded cell.",
      set: [[44,1]] },
    // 13
    { hint: "The arrow points to a shaded cell.",
      set: [[39,1]] },
    // 14
    { hint: "The arrow points to a shaded cell.",
      set: [[47,1]] },
    // 15
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 16
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[19,1]] },
    // 17
    { hint: "Suppose F4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 18
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 19
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[33,1]] },
    // 20
    { hint: "Shaded cells in different rooms never touch.",
      set: [[32,2]] },
    // 21
    { hint: "Shaded cells in different rooms never touch.",
      set: [[40,2]] },
    // 22
    { hint: "Suppose G1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 23
    { hint: "Suppose D6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[38,2]] },
    // 24
    { hint: "Suppose A7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 25
    { hint: "Suppose B7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[43,2]] },
    // 26
    { hint: "Suppose C2 is a shaded cell.\nThen B2 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 27
    { hint: "Suppose F2 is a shaded cell.\nThen E2 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[12,2]] },
    // 28
    { hint: "Suppose E2 is a shaded cell.\nThen E3 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 29
    { hint: "Suppose E3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 30
    { hint: "Suppose C1 is a shaded cell.\nThen B1 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 31
    { hint: "Suppose B1 is a shaded cell.\nThen B2 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 32
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

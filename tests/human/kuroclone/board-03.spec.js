// Kuroclone, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDMwMzAzMDEwMTA0MDMwMzAxMDEwMTA0MDMwMzAxMDEwMjA0MDMwMzAxMDEwMjAyMDAwMDAyMDIwMjAyMDAwMDAyMDIwMjAyIiwibiI6IjAsMCwwLDAsMjIsMCwwLDAsMTMsMCwwLDAsMCwwLDIyLDAsMCwwLDExLDAsMCwwLDAsMTEsMCwwLDAsMCwwLDAsMCwxMywxNCwwLDExLDAifX0',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[10,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[7,1]] },
    // 3
    { hint: "Shaded cells in different rooms never touch.",
      set: [[11,2]] },
    // 4
    { hint: "Shaded cells in different rooms never touch.",
      set: [[16,2]] },
    // 5
    { hint: "The arrow points to a shaded cell.",
      set: [[20,1]] },
    // 6
    { hint: "The arrow points to a shaded cell.",
      set: [[12,1]] },
    // 7
    { hint: "Shaded cells in different rooms never touch.",
      set: [[19,2]] },
    // 8
    { hint: "Shaded cells in different rooms never touch.",
      set: [[26,2]] },
    // 9
    { hint: "The arrow points to a shaded cell.",
      set: [[17,1]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[30,1]] },
    // 11
    { hint: "The arrow points to a shaded cell.",
      set: [[33,1]] },
    // 12
    { hint: "The arrow points to a shaded cell.",
      set: [[28,1]] },
    // 13
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 14
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 15
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 16
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 17
    { hint: "Suppose B3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 18
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 19
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 20
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[21,1]] },
    // 21
    { hint: "Shaded cells in different rooms never touch.",
      set: [[22,2]] },
    // 22
    { hint: "Shaded cells in different rooms never touch.",
      set: [[27,2]] },
    // 23
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 24
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

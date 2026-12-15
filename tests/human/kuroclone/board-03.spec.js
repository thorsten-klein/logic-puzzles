// Kuroclone, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDEwMTAxMDEwMTAwMDQwMTAxMDEwMDAwMDQwMjAyMDAwMDAzMDQwMjAyMDAwMDAzMDQwMjAyMDIwMDAzMDIwMjAyMDIwMzAzIiwibiI6IjAsMTIsMCwwLDAsMCwwLDAsMCwwLDEzLDExLDAsMCwwLDAsMCwwLDAsMCwxMywxNCwwLDAsMCwxNCwwLDAsMTQsMCwwLDAsMCwxNCwwLDAifX0',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[7,1]] },
    // 2
    { hint: "Shaded cells in different rooms never touch.",
      set: [[6,2]] },
    // 3
    { hint: "Shaded cells in different rooms never touch.",
      set: [[13,2]] },
    // 4
    { hint: "The arrow points to a shaded cell.",
      set: [[9,1]] },
    // 5
    { hint: "Shaded cells in different rooms never touch.",
      set: [[15,2]] },
    // 6
    { hint: "The arrow points to a shaded cell.",
      set: [[5,1]] },
    // 7
    { hint: "Shaded cells in different rooms never touch.",
      set: [[4,2]] },
    // 8
    { hint: "The arrow points to a shaded cell.",
      set: [[19,1]] },
    // 9
    { hint: "Shaded cells in different rooms never touch.",
      set: [[18,2]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[22,1]] },
    // 11
    { hint: "Shaded cells in different rooms never touch.",
      set: [[23,2]] },
    // 12
    { hint: "The arrow points to a shaded cell.",
      set: [[26,1]] },
    // 13
    { hint: "The arrow points to a shaded cell.",
      set: [[29,1]] },
    // 14
    { hint: "The arrow points to a shaded cell.",
      set: [[34,1]] },
    // 15
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 16
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 17
    { hint: "Suppose C6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[32,2]] },
    // 18
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[35,2]] },
    // 19
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 20
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 21
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 22
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[14,2]] },
    // 23
    { hint: "Suppose E3 is a shaded cell.\nThen F3 is a white cell, since shaded cells in different rooms never touch.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 24
    { hint: "Suppose F3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 25
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 26
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

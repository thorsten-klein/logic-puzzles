// Kuroclone, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDIwMjAxMDEwMTAyMDIwMTAxMDEwMjAyMDEwMDAwMDIwMjAwMDAwMDAyMDIwMDAwMDAiLCJuIjoiMTIsMCwyNCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMjEsMCwxMSwwLDEzLDAsMTQsMCJ9fQ',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[5,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[12,1]] },
    // 4
    { hint: "Shaded cells in different rooms never touch.",
      set: [[11,2]] },
    // 5
    { hint: "Shaded cells in different rooms never touch.",
      set: [[13,2]] },
    // 6
    { hint: "The arrow points to a shaded cell.",
      set: [[14,1]] },
    // 7
    { hint: "Shaded cells in different rooms never touch.",
      set: [[9,2]] },
    // 8
    { hint: "The arrow points to a shaded cell.",
      set: [[20,1]] },
    // 9
    { hint: "The arrow points to a shaded cell.",
      set: [[24,1]] },
    // 10
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[7,1]] },
    // 11
    { hint: "Shaded cells in different rooms never touch.",
      set: [[6,2]] },
    // 12
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[8,2]] },
    // 13
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

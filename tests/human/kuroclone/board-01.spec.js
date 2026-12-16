// Kuroclone, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDEwMTAxMDEwMTAxMDEwMTAxMDEwMDAxMDAwMDAwMDAiLCJuIjoiMCwxMiwxNCwwLDAsMCwxMiwwLDAsMCwwLDAsMTQsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[5,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[10,1]] },
    // 4
    { hint: "Shaded cells in different rooms never touch.",
      set: [[9,2]] },
    // 5
    { hint: "Shaded cells in different rooms never touch.",
      set: [[11,2]] },
    // 6
    { hint: "The arrow points to a shaded cell.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

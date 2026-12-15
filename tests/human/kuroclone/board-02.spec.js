// Kuroclone, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwMTAwMDAwMDAxMDEwMDAwMDAwMTAxMDEwMTAyMDEwMTAyMDEwMjAxMDIwMjAyMDIiLCJuIjoiMCwxMywxMiwxNCwwLDAsMCwwLDAsMTIsMCwwLDAsMCwwLDAsMCwxMywwLDAsMCwwLDE0LDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[7,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[4,1]] },
    // 4
    { hint: "Shaded cells in different rooms never touch.",
      set: [[6,2]] },
    // 5
    { hint: "Shaded cells in different rooms never touch.",
      set: [[12,2]] },
    // 6
    { hint: "The arrow points to a shaded cell.",
      set: [[14,1]] },
    // 7
    { hint: "Shaded cells in different rooms never touch.",
      set: [[13,2]] },
    // 8
    { hint: "The arrow points to a shaded cell.",
      set: [[16,1]] },
    // 9
    { hint: "Shaded cells in different rooms never touch.",
      set: [[21,2]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

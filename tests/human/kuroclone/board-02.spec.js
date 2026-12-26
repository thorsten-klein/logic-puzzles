// Kuroclone, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwMTAxMDEwMDAwMDEwMTAxMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAyMDIwMjAyMDIiLCJuIjoiMCwwLDAsMCwyMywyNCwwLDAsMCwyMywwLDE0LDAsMCwwLDEyLDAsMCwwLDAsMCwxNCwwLDAsMTEifX0',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[8,1]] },
    // 4
    { hint: "Shaded cells in different rooms never touch.",
      set: [[13,2]] },
    // 5
    { hint: "The arrow points to a shaded cell.",
      set: [[12,1]] },
    // 6
    { hint: "Shaded cells in different rooms never touch.",
      set: [[7,2]] },
    // 7
    { hint: "The arrow points to a shaded cell.",
      set: [[20,1]] },
    // 8
    { hint: "The arrow points to a shaded cell.",
      set: [[22,1]] },
    // 9
    { hint: "Shaded cells in different rooms never touch.",
      set: [[17,2]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[19,1]] },
    // 11
    { hint: "Suppose B1 is a white cell.\nNow the 2 at A2 points to an area that is too small. So B1 is a shaded cell.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

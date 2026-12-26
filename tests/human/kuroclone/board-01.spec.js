// Kuroclone, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMDAwMDAwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDEiLCJuIjoiMCwwLDAsMCwxMSwwLDExLDAsMCwyMywwLDAsMCwwLDAsMjMifX0',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[2,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[8,1]] },
    // 4
    { hint: "The arrow points to a shaded cell.",
      set: [[14,1]] },
    // 5
    { hint: "Suppose B1 is a shaded cell.\nNow the 1 at A2 points to an area that is too big. So B1 is a white cell.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose D1 is a shaded cell.\nNow the 1 at C2 points to an area that is too big. So D1 is a white cell.",
      set: [[3,2]] },
    // 7
    { hint: "Suppose A4 is a white cell.\nNow the 2 at B3 points to an area that is too small. So A4 is a shaded cell.",
      set: [[12,1]] },
    // 8
    { hint: "Suppose B4 is a shaded cell.\nNow the 2 at B3 points to an area that is too big. So B4 is a white cell.",
      set: [[13,2]] },
    // 9
    { hint: "Suppose B2 is a shaded cell.\nNow the two shaded areas at B2 and A3 have different shapes. So B2 is a white cell.",
      set: [[5,2]] },
    // 10
    { hint: "Suppose C3 is a white cell.\nNow the 2 at D4 points to an area that is too small. So C3 is a shaded cell.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

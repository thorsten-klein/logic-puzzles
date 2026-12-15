// Nanbaboru, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanbaboru', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibmFuYmFib3J1IiwiZCI6eyJuIjo0LCJrIjoyLCJtIjoiMDIwMDAyMDIwMDAwMTAwMCIsInYiOiIwMDAwMDAwMDAwMDAwMTAwIn19',
  steps: [
    // 1
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[2,1]] },
    // 2
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[3,2]] },
    // 3
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[4,1]] },
    // 4
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[6,2]] },
    // 5
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[9,2]] },
    // 6
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[11,1]] },
    // 7
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[12,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Yakazu, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yakazu', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoieWFrYXp1IiwiZCI6eyJuIjo0LCJiIjoiMDAwMTAxMDAwMDEwMTAwMCIsInYiOiIxMDAwMDAwMDAwMDAwMDEwIn19',
  steps: [
    // 1
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[1,3]] },
    // 2
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[2,2]] },
    // 3
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[4,3]] },
    // 4
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[6,1]] },
    // 5
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[7,2]] },
    // 6
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[8,2]] },
    // 7
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[9,1]] },
    // 8
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[11,1]] },
    // 9
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[13,2]] },
    // 10
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[15,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

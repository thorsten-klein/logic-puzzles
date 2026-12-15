// Yakazu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yakazu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFrYXp1IiwiZCI6eyJuIjo1LCJiIjoiMTAwMTAwMTExMDAxMDAwMDAxMTAwMDEwMCIsInYiOiIwMTAwMDQwMDA1MDAwMTAwMDAwNDAxMDAyIn19',
  steps: [
    // 1
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[2,2]] },
    // 2
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[4,1]] },
    // 3
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[10,3]] },
    // 4
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[12,2]] },
    // 5
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[14,3]] },
    // 6
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[15,1]] },
    // 7
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[16,2]] },
    // 8
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[20,2]] },
    // 9
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

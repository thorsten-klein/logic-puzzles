// Yakazu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yakazu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieWFrYXp1IiwiZCI6eyJuIjo3LCJiIjoiMTEwMTAwMDAwMDAwMDEwMDAwMDAwMDEwMDAxMTAxMDAwMDAwMDAwMTAwMDAwMDAxMSIsInYiOiIwMDIwMDAwNDEwMDAwMDAwMDAwMDQwMDAwMzAwMTAzMDAwMDAwMDAwMDIwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[4,2]] },
    // 2
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[5,1]] },
    // 3
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[6,3]] },
    // 4
    { hint: "Only 6 fits here: each stretch holds exactly 1 to its length.",
      set: [[9,6]] },
    // 5
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[10,3]] },
    // 6
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[11,5]] },
    // 7
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[12,2]] },
    // 8
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[14,5]] },
    // 9
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[15,2]] },
    // 10
    { hint: "Only 7 fits here: each stretch holds exactly 1 to its length.",
      set: [[16,7]] },
    // 11
    { hint: "Only 6 fits here: each stretch holds exactly 1 to its length.",
      set: [[17,6]] },
    // 12
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[18,1]] },
    // 13
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[19,3]] },
    // 14
    { hint: "Only 6 fits here: each stretch holds exactly 1 to its length.",
      set: [[21,6]] },
    // 15
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[23,1]] },
    // 16
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[24,2]] },
    // 17
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[31,5]] },
    // 18
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[32,4]] },
    // 19
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[33,2]] },
    // 20
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[34,1]] },
    // 21
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[35,3]] },
    // 22
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[36,2]] },
    // 23
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[37,4]] },
    // 24
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[38,1]] },
    // 25
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[40,1]] },
    // 26
    { hint: "Only 2 fits here: each stretch holds exactly 1 to its length.",
      set: [[42,2]] },
    // 27
    { hint: "Only 1 fits here: each stretch holds exactly 1 to its length.",
      set: [[43,1]] },
    // 28
    { hint: "Only 5 fits here: each stretch holds exactly 1 to its length.",
      set: [[44,5]] },
    // 29
    { hint: "Only 4 fits here: each stretch holds exactly 1 to its length.",
      set: [[45,4]] },
    // 30
    { hint: "Only 3 fits here: each stretch holds exactly 1 to its length.",
      set: [[46,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

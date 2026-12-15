// Kakuro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiIyMjIyMjIyMzOCMjIyMjMjEjOTEyIzU0NjI5MyM2OTg3NSMjOTMjODQyIzg1IzY4MyIsImd2IjpbOCwxNSwxOCwyMiwyMywyNF19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 8.",
      set: [[9,8]] },
    // 2
    { hint: "This cell has only one possible digit left: 1.",
      set: [[16,1]] },
    // 3
    { hint: "This cell has only one possible digit left: 8.",
      set: [[31,8]] },
    // 4
    { hint: "Digit 9 has only one possible cell left in this run.",
      set: [[26,9]] },
    // 5
    { hint: "No simple step is left. This cell is 1.",
      set: [[19,1]] },
    // 6
    { hint: "This cell has only one possible digit left: 2.",
      set: [[20,2]] },
    // 7
    { hint: "This cell has only one possible digit left: 3.",
      set: [[27,3]] },
    // 8
    { hint: "This cell has only one possible digit left: 2.",
      set: [[25,2]] },
    // 9
    { hint: "No simple step is left. This cell is 6.",
      set: [[29,6]] },
    // 10
    { hint: "Digit 9 has only one possible cell left in this run.",
      set: [[30,9]] },
    // 11
    { hint: "No simple step is left. This cell is 7.",
      set: [[32,7]] },
    // 12
    { hint: "This cell has only one possible digit left: 5.",
      set: [[33,5]] },
    // 13
    { hint: "No simple step is left. This cell is 9.",
      set: [[36,9]] },
    // 14
    { hint: "This cell has only one possible digit left: 3.",
      set: [[37,3]] },
    // 15
    { hint: "This cell has only one possible digit left: 8.",
      set: [[43,8]] },
    // 16
    { hint: "This cell has only one possible digit left: 5.",
      set: [[44,5]] },
    // 17
    { hint: "No simple step is left. This cell is 8.",
      set: [[39,8]] },
    // 18
    { hint: "This cell has only one possible digit left: 4.",
      set: [[40,4]] },
    // 19
    { hint: "This cell has only one possible digit left: 2.",
      set: [[41,2]] },
    // 20
    { hint: "This cell has only one possible digit left: 6.",
      set: [[46,6]] },
    // 21
    { hint: "This cell has only one possible digit left: 8.",
      set: [[47,8]] },
    // 22
    { hint: "This cell has only one possible digit left: 3.",
      set: [[48,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

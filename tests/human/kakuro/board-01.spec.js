// Kakuro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiIyMjIyMjIzc0MjMjIzM3NjEyIzU5ODc0IzgxIzQ2IzYzIyMjIiwiZ3YiOls3LDgsMTAsMTMsMTQsMTYsMTcsMjIsMjVdfX0',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 2.",
      set: [[9,2]] },
    // 2
    { hint: "This cell has only one possible digit left: 6.",
      set: [[15,6]] },
    // 3
    { hint: "This cell has only one possible digit left: 8.",
      set: [[21,8]] },
    // 4
    { hint: "This cell has only one possible digit left: 1.",
      set: [[26,1]] },
    // 5
    { hint: "This cell has only one possible digit left: 4.",
      set: [[28,4]] },
    // 6
    { hint: "This cell has only one possible digit left: 6.",
      set: [[29,6]] },
    // 7
    { hint: "This cell has only one possible digit left: 4.",
      set: [[23,4]] },
    // 8
    { hint: "Digit 3 has only one possible cell left in this run.",
      set: [[32,3]] },
    // 9
    { hint: "This cell has only one possible digit left: 9.",
      set: [[20,9]] },
    // 10
    { hint: "This cell has only one possible digit left: 5.",
      set: [[19,5]] },
    // 11
    { hint: "This cell has only one possible digit left: 6.",
      set: [[31,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

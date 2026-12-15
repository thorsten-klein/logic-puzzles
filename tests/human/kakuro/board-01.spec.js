// Kakuro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiIyMjIyMjIzc1MjgxIzkxNTYyIzEzIzIzIzgyIzQ2IyMjIzc5IiwiZ3YiOls3LDgsOSwxMCwxNl19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 1.",
      set: [[11,1]] },
    // 2
    { hint: "This cell has only one possible digit left: 5.",
      set: [[15,5]] },
    // 3
    { hint: "No simple step is left. This cell is 9.",
      set: [[13,9]] },
    // 4
    { hint: "This cell has only one possible digit left: 2.",
      set: [[17,2]] },
    // 5
    { hint: "This cell has only one possible digit left: 1.",
      set: [[14,1]] },
    // 6
    { hint: "This cell has only one possible digit left: 3.",
      set: [[20,3]] },
    // 7
    { hint: "This cell has only one possible digit left: 1.",
      set: [[19,1]] },
    // 8
    { hint: "This cell has only one possible digit left: 8.",
      set: [[25,8]] },
    // 9
    { hint: "This cell has only one possible digit left: 2.",
      set: [[26,2]] },
    // 10
    { hint: "No simple step is left. This cell is 2.",
      set: [[22,2]] },
    // 11
    { hint: "This cell has only one possible digit left: 3.",
      set: [[23,3]] },
    // 12
    { hint: "Digit 4 has only one possible cell left in this run.",
      set: [[28,4]] },
    // 13
    { hint: "This cell has only one possible digit left: 6.",
      set: [[29,6]] },
    // 14
    { hint: "This cell has only one possible digit left: 7.",
      set: [[34,7]] },
    // 15
    { hint: "This cell has only one possible digit left: 9.",
      set: [[35,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

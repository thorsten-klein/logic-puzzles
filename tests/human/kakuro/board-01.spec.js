// Kakuro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiIyMjIyMjIyMxMzg0IzQ1NjE5IzkzMjc4IzI0IzU3IzY3IzQzIiwiZ3YiOls5LDEwLDEzLDE0LDE1XX19',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 2.",
      set: [[21,2]] },
    // 2
    { hint: "The 20 down in C2–C6 can not follow the rules with 4, 6, 7, 8 or 9 at C4. So C4 is 3.",
      set: [[20,3]] },
    // 3
    { hint: "The 21 down in B3–B6 can not follow the rules with 5 at B5. So B5 is 2.",
      set: [[25,2]] },
    // 4
    { hint: "This cell has only one possible digit left: 4.",
      set: [[26,4]] },
    // 5
    { hint: "Digit 4 has only one possible cell left in this run.",
      set: [[11,4]] },
    // 6
    { hint: "This cell has only one possible digit left: 1.",
      set: [[8,1]] },
    // 7
    { hint: "This cell has only one possible digit left: 7.",
      set: [[32,7]] },
    // 8
    { hint: "This cell has only one possible digit left: 6.",
      set: [[31,6]] },
    // 9
    { hint: "This cell has only one possible digit left: 9.",
      set: [[19,9]] },
    // 10
    { hint: "Digit 8 has only one possible cell left in this run.",
      set: [[23,8]] },
    // 11
    { hint: "This cell has only one possible digit left: 7.",
      set: [[22,7]] },
    // 12
    { hint: "The 25 down in E2–E6 can not follow the rules with 3 at E5. So E5 is 5.",
      set: [[28,5]] },
    // 13
    { hint: "This cell has only one possible digit left: 7.",
      set: [[29,7]] },
    // 14
    { hint: "Digit 9 has only one possible cell left in this run.",
      set: [[17,9]] },
    // 15
    { hint: "This cell has only one possible digit left: 1.",
      set: [[16,1]] },
    // 16
    { hint: "This cell has only one possible digit left: 4.",
      set: [[34,4]] },
    // 17
    { hint: "This cell has only one possible digit left: 3.",
      set: [[35,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

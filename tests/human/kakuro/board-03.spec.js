// Kakuro, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiIyMjIyMjIyMjIzkyMTYzNDU3IzE4NzkyNjM0IzYxNDI1IyMjIyMjMjc2NTk4IzUzNjgxOTcyIzY1ODQjIzYxIyMjIyM5NzgzIyMjIyM2NTQ5IiwiZ3YiOlsxMCwxMSwxMiwxMywxNCwxNSwxNiwxOSwyMSwyMiwzMCw0Myw0Niw2MSw2OCw2OV19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 7.",
      set: [[17,7]] },
    // 2
    { hint: "This cell has only one possible digit left: 6.",
      set: [[24,6]] },
    // 3
    { hint: "This cell has only one possible digit left: 3.",
      set: [[25,3]] },
    // 4
    { hint: "This cell has only one possible digit left: 4.",
      set: [[26,4]] },
    // 5
    { hint: "This cell has only one possible digit left: 8.",
      set: [[20,8]] },
    // 6
    { hint: "This cell has only one possible digit left: 2.",
      set: [[23,2]] },
    // 7
    { hint: "This cell has only one possible digit left: 6.",
      set: [[28,6]] },
    // 8
    { hint: "This cell has only one possible digit left: 1.",
      set: [[29,1]] },
    // 9
    { hint: "This cell has only one possible digit left: 5.",
      set: [[32,5]] },
    // 10
    { hint: "This cell has only one possible digit left: 2.",
      set: [[31,2]] },
    // 11
    { hint: "This cell has only one possible digit left: 6.",
      set: [[55,6]] },
    // 12
    { hint: "This cell has only one possible digit left: 1.",
      set: [[62,1]] },
    // 13
    { hint: "This cell has only one possible digit left: 6.",
      set: [[77,6]] },
    // 14
    { hint: "This cell has only one possible digit left: 5.",
      set: [[78,5]] },
    // 15
    { hint: "Digit 9 has only one possible cell left in this run.",
      set: [[80,9]] },
    // 16
    { hint: "This cell has only one possible digit left: 4.",
      set: [[79,4]] },
    // 17
    { hint: "This cell has only one possible digit left: 8.",
      set: [[70,8]] },
    // 18
    { hint: "This cell has only one possible digit left: 7.",
      set: [[52,7]] },
    // 19
    { hint: "This cell has only one possible digit left: 3.",
      set: [[71,3]] },
    // 20
    { hint: "The 36 down in E2–E7 can not follow the rules with 3 at E6. So E6 is 8.",
      set: [[49,8]] },
    // 21
    { hint: "The 17 down in F2–F6 can not follow the rules with 4 at F5. So F5 is 6.",
      set: [[41,6]] },
    // 22
    { hint: "This cell has only one possible digit left: 1.",
      set: [[50,1]] },
    // 23
    { hint: "The 37 across in D5–I5 can not follow the rules with 5 at D5. So D5 is 2.",
      set: [[39,2]] },
    // 24
    { hint: "Digit 3 has only one possible cell left in this run.",
      set: [[47,3]] },
    // 25
    { hint: "This cell has only one possible digit left: 5.",
      set: [[56,5]] },
    // 26
    { hint: "Digit 2 has only one possible cell left in this run.",
      set: [[53,2]] },
    // 27
    { hint: "This cell has only one possible digit left: 8.",
      set: [[44,8]] },
    // 28
    { hint: "This cell has only one possible digit left: 5.",
      set: [[42,5]] },
    // 29
    { hint: "This cell has only one possible digit left: 7.",
      set: [[40,7]] },
    // 30
    { hint: "This cell has only one possible digit left: 9.",
      set: [[51,9]] },
    // 31
    { hint: "This cell has only one possible digit left: 6.",
      set: [[48,6]] },
    // 32
    { hint: "This cell has only one possible digit left: 8.",
      set: [[57,8]] },
    // 33
    { hint: "This cell has only one possible digit left: 4.",
      set: [[58,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

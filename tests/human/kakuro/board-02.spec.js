// Kakuro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiIyMjIyMjIyMjODYyNSMjNDUzODc2IzY3Izk4NyM1OTYxNDgjIyM3MzEjIyMjOTUzIyIsImd2IjpbOSwxMCwxMSwxNSwxOCwyMiwzMV19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 5.",
      set: [[12,5]] },
    // 2
    { hint: "This cell has only one possible digit left: 3.",
      set: [[17,3]] },
    // 3
    { hint: "This cell has only one possible digit left: 7.",
      set: [[23,7]] },
    // 4
    { hint: "This cell has only one possible digit left: 5.",
      set: [[29,5]] },
    // 5
    { hint: "This cell has only one possible digit left: 9.",
      set: [[30,9]] },
    // 6
    { hint: "This cell has only one possible digit left: 5.",
      set: [[16,5]] },
    // 7
    { hint: "This cell has only one possible digit left: 7.",
      set: [[38,7]] },
    // 8
    { hint: "This cell has only one possible digit left: 9.",
      set: [[45,9]] },
    // 9
    { hint: "The 28 down in F2–F7 can not follow the rules with 1, 2 or 8 at F5. So F5 is 4.",
      set: [[33,4]] },
    // 10
    { hint: "The 33 across in B5–G5 can not follow the rules with 3 or 7 at E5. So E5 is 1.",
      set: [[32,1]] },
    // 11
    { hint: "This cell has only one possible digit left: 8.",
      set: [[34,8]] },
    // 12
    { hint: "This cell has only one possible digit left: 3.",
      set: [[39,3]] },
    // 13
    { hint: "This cell has only one possible digit left: 9.",
      set: [[25,9]] },
    // 14
    { hint: "This cell has only one possible digit left: 1.",
      set: [[40,1]] },
    // 15
    { hint: "This cell has only one possible digit left: 5.",
      set: [[46,5]] },
    // 16
    { hint: "This cell has only one possible digit left: 3.",
      set: [[47,3]] },
    // 17
    { hint: "Digit 8 has only one possible cell left in this run.",
      set: [[26,8]] },
    // 18
    { hint: "This cell has only one possible digit left: 7.",
      set: [[19,7]] },
    // 19
    { hint: "This cell has only one possible digit left: 6.",
      set: [[20,6]] },
    // 20
    { hint: "This cell has only one possible digit left: 7.",
      set: [[27,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

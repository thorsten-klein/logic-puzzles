// Kakuro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakuro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiIyMjIyMjIyMxOTI0IyMjOTgzNTEyIyMjIzE2MyM3NDgyMyMjMjU0NjkjIzYyMzc1IyIsImd2IjpbOCwxOCwxOSwyOSwzMCwzMV19fQ',
  steps: [
    // 1
    { hint: "This cell has only one possible digit left: 9.",
      set: [[15,9]] },
    // 2
    { hint: "This cell has only one possible digit left: 8.",
      set: [[16,8]] },
    // 3
    { hint: "This cell has only one possible digit left: 9.",
      set: [[9,9]] },
    // 4
    { hint: "The 5 down in D2–D3 can not follow the rules with 4 at D2. So D2 is 2.",
      set: [[10,2]] },
    // 5
    { hint: "This cell has only one possible digit left: 4.",
      set: [[11,4]] },
    // 6
    { hint: "This cell has only one possible digit left: 3.",
      set: [[17,3]] },
    // 7
    { hint: "This cell has only one possible digit left: 2.",
      set: [[20,2]] },
    // 8
    { hint: "This cell has only one possible digit left: 3.",
      set: [[27,3]] },
    // 9
    { hint: "The 24 across in B5–F5 can not follow the rules with 1 at E5. E5 is 2 or 3.\nThe 25 down in E2–E7 can not follow the rules with 2 at E4. E4 is 1 or 6.\nThe 25 down in E2–E7 can not follow the rules with 3 at E5. So E5 is 2.",
      set: [[32,2]] },
    // 10
    { hint: "This cell has only one possible digit left: 3.",
      set: [[33,3]] },
    // 11
    { hint: "The 10 across in E4–G4 can not follow the rules with 6 at E4. So E4 is 1.",
      set: [[25,1]] },
    // 12
    { hint: "This cell has only one possible digit left: 6.",
      set: [[26,6]] },
    // 13
    { hint: "The 25 down in E2–E7 can not follow the rules with 8 or 9 at E6. E6 is 6 or 7.\nThe 24 down in F3–F7 can not follow the rules with 8 at F6. F6 is 5 or 9.\nThe 26 across in B6–F6 can not follow the rules with 5 at F6. So F6 is 9.",
      set: [[40,9]] },
    // 14
    { hint: "This cell has only one possible digit left: 5.",
      set: [[47,5]] },
    // 15
    { hint: "The 23 across in B7–F7 can not follow the rules with 6 at E7. E7 is 7, 8 or 9.\nThe 25 down in E2–E7 can not follow the rules with 7 or 8 at E6. So E6 is 6.",
      set: [[39,6]] },
    // 16
    { hint: "This cell has only one possible digit left: 7.",
      set: [[46,7]] },
    // 17
    { hint: "The 26 across in B6–F6 can not follow the rules with 1 or 3 at B6. B6 is 2 or 5.\nThe 26 across in B6–F6 can not follow the rules with 1 or 3 at C6. C6 is 2 or 5.\nThe 26 across in B6–F6 can not follow the rules with 1, 2, 3 or 5 at D6. So D6 is 4.",
      set: [[38,4]] },
    // 18
    { hint: "This cell has only one possible digit left: 3.",
      set: [[45,3]] },
    // 19
    { hint: "The 15 down in B5–B7 can not follow the rules with 1, 3 or 5 at B6. So B6 is 2.",
      set: [[36,2]] },
    // 20
    { hint: "This cell has only one possible digit left: 5.",
      set: [[37,5]] },
    // 21
    { hint: "This cell has only one possible digit left: 6.",
      set: [[43,6]] },
    // 22
    { hint: "This cell has only one possible digit left: 2.",
      set: [[44,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

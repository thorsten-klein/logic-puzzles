// Kin-Kon-Kan, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjUsImciOiIwMzAzMDMwMzAzMDEwMTAxMDMwMjAxMDAwMTAxMDIwNDAwMDAwMDAyMDQwNDAwMDAwMiIsImMiOiJBMyxCMSwsLEMxLEQxLEUxLCwsRjEsRzIsQTMsRjEsRDEsLEIxLEcyLEMxLEUxLCIsInByZXNldCI6IjAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The room at A4 can not follow the rules with empty or a / mirror at A4. So A4 is a \\ mirror.",
      set: [[15,2]] },
    // 2
    { hint: "The room at E2 can not follow the rules with a / mirror or a \\ mirror at E2. So E2 is empty.\nThe room at E2 can not follow the rules with empty or a / mirror at E3. So E3 is a \\ mirror.",
      set: [[14,2]] },
    // 3
    { hint: "The room at A1 can not follow the rules with a / mirror or a \\ mirror at A1. So A1 is empty.\nThe room at A1 can not follow the rules with empty or a / mirror at B1. So B1 is a \\ mirror.",
      set: [[1,2]] },
    // 4
    { hint: "The room at B3 can not follow the rules with a / mirror or a \\ mirror at B3. So B3 is empty.\nThe room at B3 can not follow the rules with empty or a \\ mirror at B4. So B4 is a / mirror.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

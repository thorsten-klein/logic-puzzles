// Kin-Kon-Kan, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjUsImciOiIwMjAyMDIwMzAzMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAxMDEwNDA0MDEwMTAxMDEwNCIsImMiOiJBMSxCMiwsQzEsRDEsRTIsRjEsLEIyLEUyLEcyLCxGMSwsQTEsQzEsLEcyLCxEMSIsInByZXNldCI6IjAwMDAwMDAwMDAwMjAwMDAwMDAwMTAwMDAifX0',
  steps: [
    // 1
    { hint: "The room at A1 can not follow the rules with a / mirror or a \\ mirror at A1. So A1 is empty.\nThe room at A1 can not follow the rules with empty or a / mirror at B1. So B1 is a \\ mirror.",
      set: [[1,2]] },
    // 2
    { hint: "The room at D1 can not follow the rules with empty or a / mirror at D1. So D1 is a \\ mirror.",
      set: [[3,2]] },
    // 3
    { hint: "The room at D4 can not follow the rules with a / mirror or a \\ mirror at D4. So D4 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at D4 can not follow the rules with empty or a / mirror at E5. So E5 is a \\ mirror.",
      set: [[24,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

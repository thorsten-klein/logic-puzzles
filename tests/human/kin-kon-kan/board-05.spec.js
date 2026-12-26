// Kin-Kon-Kan, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjYsImciOiIwMDA0MDQwNDA0MDMwMDA1MDUwNjAzMDMwMDA1MDUwMTAxMDEwMDAwMDAwMTAxMDEwMjAwMDAwMjAyMDEwMjAyMDIwMjAyMDIiLCJjIjoiQTEsQjQsLEMxLEQxLEUxLEYxLEcxLCxIMSxJMSxCNCxJMSxDMSxKMixHMSwsQTEsRDEsRTEsSDEsSjIsLEYxIiwicHJlc2V0IjoiMDAwMDIwMDAwMTAwMDAwMDAwMDIwMDAwMDAwMDAwMTAwMDAwIn19',
  steps: [
    // 1
    { hint: "The room at B2 can not follow the rules with a / mirror or a \\ mirror at B2. So B2 is empty.\nThe room at B2 can not follow the rules with a / mirror or a \\ mirror at C2. So C2 is empty.\nThe room at B2 can not follow the rules with empty or a / mirror at B3. So B3 is a \\ mirror.",
      set: [[13,2]] },
    // 2
    { hint: "The room at F1 can not follow the rules with a / mirror or a \\ mirror at F1. So F1 is empty.\nThe room at F1 can not follow the rules with a / mirror or a \\ mirror at E2. So E2 is empty.\nThe room at F1 can not follow the rules with empty or a / mirror at F2. So F2 is a \\ mirror.",
      set: [[11,2]] },
    // 3
    { hint: "The room at D3 can not follow the rules with empty or a \\ mirror at D3. So D3 is a / mirror.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

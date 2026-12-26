// Kin-Kon-Kan, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjYsImciOiIwNDA0MDEwMTAwMDAwNDA0MDEwMDAwMDYwNDA0MDQwNDAyMDIwNDAzMDMwNTAyMDIwNDAzMDMwMzAzMDMwNDAzMDMwMzAzMDMiLCJjIjoiQTIsLEIyLEMxLEQxLEEyLEUxLCxGMSxHMSxIMSxCMixFMSxGMSxJMixHMSxIMSwsSjIsSjIsRDEsQzEsSTIsIiwicHJlc2V0IjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The room at A1 can not follow the rules with empty or a / mirror at A1. So A1 is a \\ mirror.",
      set: [[0,2]] },
    // 2
    { hint: "The room at C1 can not follow the rules with a / mirror or a \\ mirror at C1. So C1 is empty.\nThe room at C1 can not follow the rules with a / mirror or a \\ mirror at D1. So D1 is empty.\nThe room at C1 can not follow the rules with empty or a / mirror at C2. So C2 is a \\ mirror.",
      set: [[8,2]] },
    // 3
    { hint: "The room at E1 can not follow the rules with a / mirror or a \\ mirror at E1. So E1 is empty.\nThe room at E1 can not follow the rules with empty or a \\ mirror at F1. So F1 is a / mirror.",
      set: [[5,1]] },
    // 4
    { hint: "The room at F2 can not follow the rules with empty or a / mirror at F2. So F2 is a \\ mirror.",
      set: [[11,2]] },
    // 5
    { hint: "The room at D4 can not follow the rules with empty or a / mirror at D4. So D4 is a \\ mirror.",
      set: [[21,2]] },
    // 6
    { hint: "The room at E3 can not follow the rules with empty or a / mirror at E3. So E3 is a \\ mirror.",
      set: [[16,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

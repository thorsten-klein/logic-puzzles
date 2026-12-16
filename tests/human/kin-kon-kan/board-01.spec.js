// Kin-Kon-Kan, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjQsImciOiIwMTAxMDIwMjAwMDIwMjAyMDAwMDAwMDAwMDAwMDAwMCIsImMiOiIsQTEsLCwsLCwsLCxCMiwsQjIsQTEsLCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B2 is empty. Then:\nNow the room at A2 can not be filled by the rules.\nSo B2 is not empty.\nSo B2 is a \\ mirror.",
      set: [[5,2]] },
    // 2
    { hint: "The room at A2 can not follow the rules with empty at A3. So A3 is a / mirror.",
      set: [[8,1]] },
    // 3
    { hint: "The room at A1 can not follow the rules with empty or a \\ mirror at A1. So A1 is a / mirror.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

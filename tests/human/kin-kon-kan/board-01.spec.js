// Kin-Kon-Kan, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjQsImciOiIwMjAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCIsImMiOiIsQTMsLCwsLCwsLEEzLCwsLCwsIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[1,1]] },
    // 3
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

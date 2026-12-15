// Kin-Kon-Kan, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjUsImciOiIwMjAyMDIwMDAwMDIwMDAwMDAwMzAwMDAwNDAzMDMwMDAwMDQwMzAzMDEwMTA0MDMwMyIsImMiOiIsLCwsQTIsQjMsQTIsLCxDMSxCMywsLCwsLEMxLCwsIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[2,2]] },
    // 2
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[6,1]] },
    // 3
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[9,1]] },
    // 4
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[20,1]] },
    // 5
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

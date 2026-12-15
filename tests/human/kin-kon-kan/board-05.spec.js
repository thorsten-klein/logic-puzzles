// Kin-Kon-Kan, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjYsImciOiIwMDAwMDAwNDA0MDQwMDAwMDAwNDA0MDQwMjAwMDAwNDA0MDQwMjAyMDIwNDA1MDUwMTAxMDQwNDA0MDMwMTAxMDQwNjA2MDMiLCJjIjoiQTMsLCwsLCxCMSxDMixEMSwsRTEsQzIsQjEsLCxEMSwsQTMsLCwsRTEsLCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[0,2]] },
    // 2
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[3,2]] },
    // 3
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[20,2]] },
    // 4
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[22,1]] },
    // 5
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[25,1]] },
    // 6
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[29,2]] },
    // 7
    { hint: "No simple step is left. This room's mirror is here.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

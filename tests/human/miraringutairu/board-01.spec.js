// Miraringutairu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miraringutairu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWlyYXJpbmd1dGFpcnUiLCJkIjp7InIiOjUsImMiOjUsImciOiIwLDAsMCwwLDAsMCwxLDAsMSwwLDEsMCw1LDAsMSw1LDEsMCwyLDAsMSwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "Suppose A2 is a shaded cell.\nNow the shaded area at A2 does not fit its number. So A2 is a white cell.",
      set: [[5,2]] },
    // 2
    { hint: "Suppose B3 is a shaded cell.\nNow the shaded area at B2 does not fit its number. So B3 is a white cell.",
      set: [[11,2]] },
    // 3
    { hint: "Suppose D3 is a shaded cell.\nNow the shaded area at D2 does not fit its number. So D3 is a white cell.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose C4 is a shaded cell.\nNow the shaded area at A3 does not fit its number. So C4 is a white cell.",
      set: [[17,2]] },
    // 5
    { hint: "Suppose C2 is a white cell.\nNow the shaded area at C3 does not fit its number. So C2 is a shaded cell.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

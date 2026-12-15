// Turf, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCw1LDIzLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[7,1]] },
    // 2
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

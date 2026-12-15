// Turf, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsNSwxLDAsNiw0LDAsOCwyOCwwLDAsMCwwLDAsMCw5LDgsMSw0LDAsNywwLDAsMCwwLDAsNiwwLDksNiwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 2
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[17,1]] },
    // 3
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[24,1]] },
    // 4
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[25,1]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[26,1]] },
    // 6
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[30,1]] },
    // 7
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[31,1]] },
    // 9
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

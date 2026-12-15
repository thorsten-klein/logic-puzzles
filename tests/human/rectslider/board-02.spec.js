// Rectslider, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rectslider', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmVjdHNsaWRlciIsImQiOnsiciI6NSwiYyI6NSwicCI6W1s4LC0xLDBdLFs5LDMsMF0sWzE4LC0xLDBdLFsxLDIsMF0sWzcsLTEsMF0sWzMsLTEsMF0sWzE2LC0xLDBdXX19',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[1,24]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[2,23]] },
    // 3
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[3,11]] },
    // 4
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[4,22]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

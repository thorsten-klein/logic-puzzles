// Satogaeri, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo1LCJjIjo1LCJwIjpbWzE3LDIsMF0sWzIyLDEsMF0sWzEzLDMsMF0sWzE1LC0xLDBdLFs5LDMsMF1dLCJ4IjoiMDIwNDA0MDQwNDAyMDQwNDA0MDQwMjAyMDIwMjAyMDMwMDAwMDAwMDAxMDEwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[0,19]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[1,21]] },
    // 3
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[2,10]] },
    // 4
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[4,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

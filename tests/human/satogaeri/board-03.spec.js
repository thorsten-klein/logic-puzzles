// Satogaeri, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo2LCJjIjo2LCJwIjpbWzIzLDAsMF0sWzIyLDAsMF0sWzE1LDIsMF0sWzE5LDIsMF0sWzcsLTEsMF0sWzM1LDIsMF0sWzE2LDEsMF1dLCJ4IjoiMDEwMTAxMDEwNjA2MDEwMTAxMDQwNjA2MDIwMjAxMDEwNjAwMDMwMzAxMDEwMTAwMDMwMzAxMDEwMTAwMDMwMzAzMDUwNTA1In19',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[2,13]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[3,31]] },
    // 3
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[4,9]] },
    // 4
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[5,33]] },
    // 5
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[6,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

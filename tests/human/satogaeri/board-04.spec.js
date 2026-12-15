// Satogaeri, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo3LCJjIjo3LCJwIjpbWzQ2LDIsMF0sWzMsMiwwXSxbMzEsMiwwXSxbNCwyLDBdLFs4LDAsMF0sWzM1LDAsMF0sWzQ3LDAsMF0sWzM4LDIsMF0sWzEzLDMsMF0sWzIzLC0xLDBdXSwieCI6IjAxMDEwMTAxMDMwMzAzMDEwNDA4MDgwMzAzMDMwMTA0MDgwODAzMDMwMzA5MDcwNzAwMDAwMzAzMDIwMjA3MDcwMDAzMDMwNTA3MDcwNzA3MDYwNjA1MDUwNzA3MDcwNjA2In19',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[0,32]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[1,1]] },
    // 3
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[2,29]] },
    // 4
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[3,6]] },
    // 5
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[7,36]] },
    // 6
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[8,10]] },
    // 7
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[9,21]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

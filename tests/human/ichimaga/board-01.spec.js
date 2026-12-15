// Ichimaga, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjUsImMiOjUsImkiOiI5LjIsNy4zLDIyLi0xLDUuMSwyNC4xIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[6,1],[7,1]] },
    // 2
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[29,1],[34,1],[39,1]] },
    // 3
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[27,1],[32,1],[37,1]] },
    // 4
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[4,1],[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

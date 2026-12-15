// Usotatami, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usotatami', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidXNvdGF0YW1pIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDA0MDAyMDAzNTAzMDQzMiJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[3,3,3,3]], remove: [] },
    // 2
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,1,0,3]], remove: [] },
    // 3
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,3,0]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[3,1,3,1]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,1,1,3]], remove: [] },
    // 6
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[2,1,2,1]], remove: [] },
    // 7
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[2,3,2,3]], remove: [] },
    // 8
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,2,3,2]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

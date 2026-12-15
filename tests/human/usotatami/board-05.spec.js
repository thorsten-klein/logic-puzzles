// Usotatami, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usotatami', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidXNvdGF0YW1pIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwNTAyMDAwMjUwMDAwMDMwMDAzMDAzMzAwMjIyMzM1NTAyIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[4,5,4,5]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[5,0,5,0]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[5,5,5,5]], remove: [] },
    // 4
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,1,0,4]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,4,0]], remove: [] },
    // 6
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,5,0,5]], remove: [] },
    // 7
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,4,1,5]], remove: [] },
    // 8
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[1,1,1,3]], remove: [] },
    // 9
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[2,2,2,5]], remove: [] },
    // 10
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,1,5,1]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[4,3,4,3]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,2,3,3]], remove: [] },
    // 13
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,2,5,2]], remove: [] },
    // 14
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[3,5,3,5]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,4,5,4]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[5,3,5,3]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

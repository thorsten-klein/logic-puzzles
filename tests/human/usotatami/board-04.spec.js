// Usotatami, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usotatami', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidXNvdGF0YW1pIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMzIxMDEyMDAwMjAzMDMwMDQxMDE0MDIwMzAwMDAwMzAwMzQyIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,1,0,1]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,5,0,5]], remove: [] },
    // 3
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,0,3,0]], remove: [] },
    // 4
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,2,1,2]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,1,2,1]], remove: [] },
    // 6
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,3,0,4]], remove: [] },
    // 7
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[1,3,4,3]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[3,4,3,4]], remove: [] },
    // 9
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,2,4,2]], remove: [] },
    // 10
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,4,5,4]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,2,5,3]], remove: [] },
    // 12
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[1,4,1,5]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[2,4,2,4]], remove: [] },
    // 14
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[2,5,4,5]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[5,5,5,5]], remove: [] },
    // 16
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[3,1,5,1]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,4,0]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[5,0,5,0]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

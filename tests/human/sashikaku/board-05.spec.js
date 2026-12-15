// Sashikaku, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikaku', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWt1IiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDAwMDEwMDEyMDAwMTAwMDAwMDAwMDAxMDEwMDAwMDAwMDAyMzAwMDAxMDQyMDEwMDAwNDAwMDAwMDAzMDAwMTAwMDAwMzIyMDIwMDQwMDAxIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,8,1,8]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[3,7,6,7]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[2,8,3,8]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,5,8]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[7,7,8,7]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[6,8,7,8]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[8,8,8,8]], remove: [] },
    // 8
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,1,5]], remove: [] },
    // 9
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,6,1,7]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[2,7,2,7]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[8,0,8,1]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,6,8,6]], remove: [] },
    // 13
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,0,3,3]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,4,3,5]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,6,5,6]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,0,6,0]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[7,0,7,0]], remove: [] },
    // 18
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,1,7,4]], remove: [] },
    // 19
    { hint: "This clue fits in only one rectangle.",
      add: [[4,5,4,5]], remove: [] },
    // 20
    { hint: "This clue fits in only one rectangle.",
      add: [[8,2,8,5]], remove: [] },
    // 21
    { hint: "This clue fits in only one rectangle.",
      add: [[5,5,7,5]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

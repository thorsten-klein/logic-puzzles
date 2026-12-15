// Nawabari, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nawabari', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibmF3YWJhcmkiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjAwMDAwMDAwMDUyMDAwMDAwMjM1MDAwMDAwMDAwMDAwMDQwMDAwMDAwMDAwMDIwMzAwMDAyNTAwMDAwNDAwMDUwMDAzMDQwMDAwMzA1MDAwMDAwMDAwNTAwMDAwMDM1NTAwMDQifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,9,0,9]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[1,9,1,9]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[5,3,5,3]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[6,3,6,3]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[7,6,7,6]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[8,6,8,6]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[9,4,9,4]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[9,5,9,5]], remove: [] },
    // 9
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,3,4,3]], remove: [] },
    // 10
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,4,6,6]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,3,7]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[4,7,5,8]], remove: [] },
    // 13
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,2,3]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,9,5,9]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,8,3,8]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,4,8,5]], remove: [] },
    // 17
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[9,6,9,9]], remove: [] },
    // 18
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,7,8,8]], remove: [] },
    // 19
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,9,8,9]], remove: [] },
    // 20
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[3,0,6,2]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,0,9,3]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

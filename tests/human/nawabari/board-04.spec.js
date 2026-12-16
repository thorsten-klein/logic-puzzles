// Nawabari, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nawabari', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibmF3YWJhcmkiLCJkIjp7InIiOjksImMiOjksImciOiIwMjAzMDAwMDQwMDAwMDAwNDAwMDAwNDQwMzAwMDAwMzAwMDA0MDAwMDA1MDUwNTUwMDA0MDUwMDAyMDUwNDAzMDAwMDAwNTMwNTQwNTQwNTAifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[4,6,4,6]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,4,8]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[5,1,5,1]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[5,2,5,2]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[5,8,5,8]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[6,5,6,5]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[7,7,7,7]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[6,8,8,8]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[8,1,8,1]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[8,4,8,4]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[8,7,8,7]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,5,8,5]], remove: [] },
    // 13
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,1,7,4]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[8,2,8,3]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,3,5,4]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,3,2]], remove: [] },
    // 17
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,3,2,4]], remove: [] },
    // 18
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,6,3,7]], remove: [] },
    // 19
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,3,1,6]], remove: [] },
    // 20
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,7,1,7]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,8,3,8]], remove: [] },
    // 22
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,0,4,2]], remove: [] },
    // 23
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,7,6,7]], remove: [] },
    // 24
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,0,8,0]], remove: [] },
    // 25
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,5,5,5]], remove: [] },
    // 26
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,6,8,6]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

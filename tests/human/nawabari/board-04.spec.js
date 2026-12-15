// Nawabari, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nawabari', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibmF3YWJhcmkiLCJkIjp7InIiOjksImMiOjksImciOiIwMDAzMDAwNDAwMjAwMDAwMDQwNDAwMDAwMDQwNTUwMDAwNDAwMDAwMDA1MDQ0MDAwMzQwMDAwMDAwMDAwMDAwMTAwMzAwMzAwMDAwMDA0MDQifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,1,2]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[3,1,3,1]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[3,2,3,2]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[4,6,4,6]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,1,5,4]], remove: [] },
    // 6
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,6,7,7]], remove: [] },
    // 7
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,4,7,5]], remove: [] },
    // 8
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,0,8,3]], remove: [] },
    // 9
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[8,4,8,6]], remove: [] },
    // 10
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[8,7,8,8]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,7,4,7]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,3,3,6]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[4,5,5,5]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,1,2,2]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,0,5,0]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,8,3,8]], remove: [] },
    // 17
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,7,2,7]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[0,8,1,8]], remove: [] },
    // 19
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,8,7,8]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

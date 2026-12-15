// Rekuto, board 04 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rekuto', 4, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoicmVrdXRvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIwMDUwMDA1MDAyNTQwNTAwMDAwNTAwMDAwNTAwNTAwMDA2MjAyNTIwNDIwMDAwMjAyMDAwMDA1MDAwNTAwMzAwMDA2MDAwMDAwMzAwMDMwNDAwNTAyMDAwMDIyMDAwNTAwNTAyIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,9,0,9]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,3,0]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[3,4,3,4]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[3,6,3,6]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[3,8,3,8]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,6,0]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[4,1,4,1]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[4,6,4,6]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,4,8]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[8,4,8,4]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[8,9,8,9]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[9,0,9,0]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[9,9,9,9]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,1,3,1]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,1,0,4]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,2,2,4]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[3,2,6,3]], remove: [] },
    // 18
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,9,4,9]], remove: [] },
    // 19
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,1,6,1]], remove: [] },
    // 20
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,0,8,2]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,3,8,3]], remove: [] },
    // 22
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,4,7,4]], remove: [] },
    // 23
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,6,2,8]], remove: [] },
    // 24
    { hint: "This clue fits in only one rectangle.",
      add: [[0,5,0,8]], remove: [] },
    // 25
    { hint: "This clue fits in only one rectangle.",
      add: [[3,7,6,7]], remove: [] },
    // 26
    { hint: "This clue fits in only one rectangle.",
      add: [[5,8,8,8]], remove: [] },
    // 27
    { hint: "This clue fits in only one rectangle.",
      add: [[5,9,7,9]], remove: [] },
    // 28
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,5,4,5]], remove: [] },
    // 29
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,5,8,6]], remove: [] },
    // 30
    { hint: "This clue fits in only one rectangle.",
      add: [[7,7,8,7]], remove: [] },
    // 31
    { hint: "This clue fits in only one rectangle.",
      add: [[9,5,9,8]], remove: [] },
    // 32
    { hint: "This clue fits in only one rectangle.",
      add: [[9,1,9,4]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

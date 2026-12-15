// Rekuto, board 03 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rekuto', 3, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoicmVrdXRvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDAzMzAwMDQwNTAwMDIwNjAwMDAwMDAwMDA1MDUzMDQwMDAwMzMwNTAwMjMzMDAwMjUzNDAwNDAwMDAwMDAwMDA1NDA0MDQzMDIyMDAwMDAyIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[1,4,1,4]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,1,3,1]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[0,2,1,2]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,3,0]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,5,0]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[4,6,4,6]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[5,3,5,3]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[6,8,7,8]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[8,1,8,1]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[8,2,8,2]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[8,8,8,8]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,3,0,4]], remove: [] },
    // 13
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,3,4,3]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,2,3,2]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,5,5,5]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,0,8,0]], remove: [] },
    // 17
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,1,7,2]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[4,1,4,2]], remove: [] },
    // 19
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,3,8,3]], remove: [] },
    // 20
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,4,8,4]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,4,4,4]], remove: [] },
    // 22
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,5,8,5]], remove: [] },
    // 23
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,6,8,7]], remove: [] },
    // 24
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,6,6,7]], remove: [] },
    // 25
    { hint: "This clue fits in only one rectangle.",
      add: [[3,7,4,7]], remove: [] },
    // 26
    { hint: "This clue fits in only one rectangle.",
      add: [[0,5,3,6]], remove: [] },
    // 27
    { hint: "This clue fits in only one rectangle.",
      add: [[0,8,3,8]], remove: [] },
    // 28
    { hint: "This clue fits in only one rectangle.",
      add: [[0,7,2,7]], remove: [] },
    // 29
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,5,8]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

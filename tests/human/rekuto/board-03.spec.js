// Rekuto, board 03 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rekuto', 3, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoicmVrdXRvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDUwMDAwNTIzMDA0MDAwMDUwMDQwMDAwMDAzMzIwMDA2MDAwMDIwMDAwMDA0MjQwMDA1MDAwMDA1NTAwMzAwMzAwMjAwMDMzMDMzMjQwNDIwIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,7,0,7]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,8,1,8]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[3,1,3,1]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[4,1,4,1]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[5,0,5,0]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[7,3,7,3]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[7,2,8,2]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[3,2,6,2]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[5,1,7,1]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[8,0,8,1]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,7,0]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[8,3,8,3]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[7,5,8,6]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[6,7,7,7]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[6,4,8,4]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[3,3,6,3]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[8,7,8,7]], remove: [] },
    // 18
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,0,3]], remove: [] },
    // 19
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,0,2,1]], remove: [] },
    // 20
    { hint: "This clue fits in only one rectangle.",
      add: [[3,0,4,0]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,2,2,3]], remove: [] },
    // 22
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,5,6,6]], remove: [] },
    // 23
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,8,8,8]], remove: [] },
    // 24
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,8,6,8]], remove: [] },
    // 25
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,8,3,8]], remove: [] },
    // 26
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,7,4,7]], remove: [] },
    // 27
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,4,5,7]], remove: [] },
    // 28
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,1,6]], remove: [] },
    // 29
    { hint: "This clue fits in only one rectangle.",
      add: [[2,4,4,6]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

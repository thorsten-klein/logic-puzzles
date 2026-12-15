// Meadows, board 04 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meadows', 4, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWVhZG93cyIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiMDAwMTAwMTEwMTAwMTEwMDAwMDEwMDAxMDAwMTAxMTAxMTExMTAwMTEwMDExMTAwMDExMDAwMDAwMDAxMTAwMDEwMDEwMTEwMDEwMDAxMTEwMDExMDEwMDAwMDExMTExMTExMCJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,3,0,3]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,9,0,9]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[1,3,1,3]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[1,9,1,9]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[2,3,2,3]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[2,9,2,9]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[3,3,3,3]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[3,4,3,4]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[3,5,3,5]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[3,9,3,9]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,4,0]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[4,4,4,4]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[4,9,4,9]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[5,0,5,0]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[5,9,5,9]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,6,0]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[6,9,6,9]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[7,8,7,8]], remove: [] },
    // 19
    { hint: "This clue fits in only one rectangle.",
      add: [[7,9,7,9]], remove: [] },
    // 20
    { hint: "This clue fits in only one rectangle.",
      add: [[8,3,8,3]], remove: [] },
    // 21
    { hint: "This clue fits in only one rectangle.",
      add: [[9,2,9,2]], remove: [] },
    // 22
    { hint: "This clue fits in only one rectangle.",
      add: [[9,3,9,3]], remove: [] },
    // 23
    { hint: "This clue fits in only one rectangle.",
      add: [[9,4,9,4]], remove: [] },
    // 24
    { hint: "This clue fits in only one rectangle.",
      add: [[9,5,9,5]], remove: [] },
    // 25
    { hint: "This clue fits in only one rectangle.",
      add: [[9,6,9,6]], remove: [] },
    // 26
    { hint: "This clue fits in only one rectangle.",
      add: [[9,7,9,7]], remove: [] },
    // 27
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,2,2]], remove: [] },
    // 28
    { hint: "This clue fits in only one rectangle.",
      add: [[3,0,3,0]], remove: [] },
    // 29
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,2,6]], remove: [] },
    // 30
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,7,1,8]], remove: [] },
    // 31
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,7,3,8]], remove: [] },
    // 32
    { hint: "This clue fits in only one rectangle.",
      add: [[3,6,3,6]], remove: [] },
    // 33
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,1,4,2]], remove: [] },
    // 34
    { hint: "This clue fits in only one rectangle.",
      add: [[4,3,4,3]], remove: [] },
    // 35
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,6,6,8]], remove: [] },
    // 36
    { hint: "This clue fits in only one rectangle.",
      add: [[4,5,4,5]], remove: [] },
    // 37
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,1,7,3]], remove: [] },
    // 38
    { hint: "This clue fits in only one rectangle.",
      add: [[7,0,7,0]], remove: [] },
    // 39
    { hint: "This clue fits in only one rectangle.",
      add: [[8,2,8,2]], remove: [] },
    // 40
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,4,6,5]], remove: [] },
    // 41
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,4,8,5]], remove: [] },
    // 42
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,6,8,7]], remove: [] },
    // 43
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[8,0,9,1]], remove: [] },
    // 44
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[8,8,9,9]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

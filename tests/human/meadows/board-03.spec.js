// Meadows, board 03 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meadows', 3, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibWVhZG93cyIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjEwMDAwMDExMTEwMTAwMDAwMTAwMTEwMDAxMTAxMDAwMTExMTAwMDEwMDExMTAxMDAxMDEwMDExMDEwMDExMDExMTEwMDExMTExMTEwMTExMSJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,0,0]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,7,0,7]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[0,8,0,8]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[1,8,1,8]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[2,2,2,2]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[2,8,2,8]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[3,6,3,6]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[3,7,3,7]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[3,8,3,8]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[4,6,4,6]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[4,7,4,7]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,4,8]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[5,6,5,6]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,6,0]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[6,1,6,1]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[6,6,6,6]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[7,0,7,0]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[7,1,7,1]], remove: [] },
    // 19
    { hint: "This clue fits in only one rectangle.",
      add: [[7,2,7,2]], remove: [] },
    // 20
    { hint: "This clue fits in only one rectangle.",
      add: [[7,3,7,3]], remove: [] },
    // 21
    { hint: "This clue fits in only one rectangle.",
      add: [[7,6,7,6]], remove: [] },
    // 22
    { hint: "This clue fits in only one rectangle.",
      add: [[7,7,7,7]], remove: [] },
    // 23
    { hint: "This clue fits in only one rectangle.",
      add: [[7,8,7,8]], remove: [] },
    // 24
    { hint: "This clue fits in only one rectangle.",
      add: [[8,0,8,0]], remove: [] },
    // 25
    { hint: "This clue fits in only one rectangle.",
      add: [[8,1,8,1]], remove: [] },
    // 26
    { hint: "This clue fits in only one rectangle.",
      add: [[8,2,8,2]], remove: [] },
    // 27
    { hint: "This clue fits in only one rectangle.",
      add: [[8,3,8,3]], remove: [] },
    // 28
    { hint: "This clue fits in only one rectangle.",
      add: [[8,6,8,6]], remove: [] },
    // 29
    { hint: "This clue fits in only one rectangle.",
      add: [[8,7,8,7]], remove: [] },
    // 30
    { hint: "This clue fits in only one rectangle.",
      add: [[8,8,8,8]], remove: [] },
    // 31
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,1,1,2]], remove: [] },
    // 32
    { hint: "This clue fits in only one rectangle.",
      add: [[1,0,1,0]], remove: [] },
    // 33
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,3,2,5]], remove: [] },
    // 34
    { hint: "This clue fits in only one rectangle.",
      add: [[0,6,0,6]], remove: [] },
    // 35
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,6,2,7]], remove: [] },
    // 36
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,0,3,1]], remove: [] },
    // 37
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,2,4,3]], remove: [] },
    // 38
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,4,4,5]], remove: [] },
    // 39
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,0,5,1]], remove: [] },
    // 40
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,2,6,3]], remove: [] },
    // 41
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,4,6,5]], remove: [] },
    // 42
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,7,6,8]], remove: [] },
    // 43
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,4,8,5]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

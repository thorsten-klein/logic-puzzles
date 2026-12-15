// Meadows, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meadows', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWVhZG93cyIsImQiOnsiciI6NywiYyI6NywiZyI6IjAxMTExMTEwMDEwMDAxMTExMDEwMTAxMTAwMDEwMDAwMDExMTEwMDAwMTExMDEwMDAifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,2,0,2]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,3,0,3]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[0,4,0,4]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[0,5,0,5]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[0,6,0,6]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[1,2,1,2]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[1,6,1,6]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[2,0,2,0]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[2,1,2,1]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[2,2,2,2]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[2,6,2,6]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[3,6,3,6]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[4,6,4,6]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[5,0,5,0]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,6,0]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[6,1,6,1]], remove: [] },
    // 17
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,1,1]], remove: [] },
    // 18
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,3,3,5]], remove: [] },
    // 19
    { hint: "This clue fits in only one rectangle.",
      add: [[3,2,3,2]], remove: [] },
    // 20
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,0,4,1]], remove: [] },
    // 21
    { hint: "This clue fits in only one rectangle.",
      add: [[5,1,5,1]], remove: [] },
    // 22
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,2,6,4]], remove: [] },
    // 23
    { hint: "This clue fits in only one rectangle.",
      add: [[4,5,4,5]], remove: [] },
    // 24
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,5,6,6]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

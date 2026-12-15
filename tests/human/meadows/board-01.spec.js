// Meadows, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meadows', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWVhZG93cyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjEwMTExMDAxMDExMTAwMTExMTExMTExMTEifX0',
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
      add: [[1,4,1,4]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[2,0,2,0]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[2,1,2,1]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[2,4,2,4]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[3,0,3,0]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[3,1,3,1]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[3,2,3,2]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[3,3,3,3]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[3,4,3,4]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,4,0]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[4,1,4,1]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[4,2,4,2]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[4,3,4,3]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[4,4,4,4]], remove: [] },
    // 18
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,1,1]], remove: [] },
    // 19
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,2,2,3]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

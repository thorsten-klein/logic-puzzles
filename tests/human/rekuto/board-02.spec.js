// Rekuto, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rekuto', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicmVrdXRvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDAwMDAwMzAwMDAwMDA4MDAwNjAyMDAwMDAwMDAwMDAwMjQwMDYwNDIwNDAwMjAwMyJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[2,6,2,6]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[4,5,4,5]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[3,6,5,6]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[5,5,5,5]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[6,3,6,3]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[6,5,6,6]], remove: [] },
    // 7
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,6,1,6]], remove: [] },
    // 8
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,3,5]], remove: [] },
    // 9
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,3,3]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,5,3]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[4,4,6,4]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,6,2]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

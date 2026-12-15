// Sashikaku, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikaku', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWt1IiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDAwMDAwNDEwMDAwMzAxMDIwMDAwMTAwMDAwMDAwMDAwMDEyNDAyMjQxMTEwMDEwMSJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[2,0,2,0]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,5,0]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[3,0,3,0]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[2,1,5,1]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[4,4,5,4]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[5,6,5,6]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,6,0]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[6,1,6,1]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[6,4,6,4]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[6,6,6,6]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,1,1]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,2,6,3]], remove: [] },
    // 13
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,5,6,5]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[4,6,4,6]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,2,3,4]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[0,6,3,6]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[0,5,2,5]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

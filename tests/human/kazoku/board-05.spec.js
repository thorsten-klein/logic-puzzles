// Kazoku, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kazoku', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2F6b2t1IiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAwMDAyejAwMDAwMDAyMDAwNzAwMDAwMDAwMDAwMDAwIiwieCI6IjEwMDAwMDAwMDAxMDExMDAwMDAwMTAxMDAwMDEwMDExMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[2,0,5,3]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,1,2]], remove: [] },
    // 3
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,3,1,5]], remove: [] },
    // 4
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,4,5,5]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Kazoku, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kazoku', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2F6b2t1IiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMHowMDAwMDAwMDAwMDAwMDAzMDIwMDAwMDAzMDAwMjEwIiwieCI6IjAxMDAwMDAxMDAwMTAwMDAxMDAwMDAwMTEwMDAxMDAwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,5,3]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[5,4,5,4]], remove: [] },
    // 3
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,4,4,4]], remove: [] },
    // 4
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,3,3]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,2,5]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[3,5,5,5]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Kazoku, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kazoku', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2F6b2t1IiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiejAwMDAwMDAwMDAwMDAwMDAwMDMxMDAyMiIsIngiOiIwMDAwMTAwMTAxMDAwMDAwMDAxMDAxMDAxIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[4,4,4,4]], remove: [] },
    // 2
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,3,4]], remove: [] },
    // 3
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,1,4,3]], remove: [] },
    // 4
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,3,3]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,4,0]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Nawabari, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nawabari', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibmF3YWJhcmkiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMDMwMDAwMDAwMDAwMDMwMDAzNDQwNDAwMDAwMDA0MDA0MzQ1NTAwMDA1MDAzMDUwIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[5,1,5,1]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[5,2,5,2]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,6,0]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[6,5,6,5]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,5,5,5]], remove: [] },
    // 6
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,1,6,4]], remove: [] },
    // 7
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,3,5,4]], remove: [] },
    // 8
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,5,3,5]], remove: [] },
    // 9
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,1,4,1]], remove: [] },
    // 10
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,2,1]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,0,5,0]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,6,6,6]], remove: [] },
    // 13
    { hint: "Suppose the clue at C1 uses C1–G2. Then the clue at G3 has no rectangle left. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,2,1,5]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,6,2,6]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,2,4,2]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

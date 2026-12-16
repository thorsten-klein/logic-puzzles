// Tatamibari, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tatamibari', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGF0YW1pYmFyaSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAwMDAwMDAzMDAwMDAxMDAwMzAwMDExMDAwMDAwMDAwMDAzMDEwMTAwMDMwMDAyMDMifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[3,0,3,0]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[5,6,6,6]], remove: [] },
    // 3
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,2,1]], remove: [] },
    // 4
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,3,5,5]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,2,2,3]], remove: [] },
    // 6
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,2,6]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[3,6,4,6]], remove: [] },
    // 8
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,1,4,2]], remove: [] },
    // 9
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,0,6,0]], remove: [] },
    // 10
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,1,6,2]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,3,6,5]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

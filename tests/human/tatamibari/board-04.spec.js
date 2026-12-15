// Tatamibari, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tatamibari', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidGF0YW1pYmFyaSIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAwMDAxMDAwMDAzMDAzMDAwMDAwMTAwMDAwMDAwMDIzMDAwMzAwMjAyMDAxMDAwMDMwMjAwMDAwMDAwMDEyMDEifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,7,0]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[7,5,7,6]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[7,7,7,7]], remove: [] },
    // 4
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,5,2,6]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,1,7,3]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[5,3,5,3]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[7,4,7,4]], remove: [] },
    // 8
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,4,6,7]], remove: [] },
    // 9
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,7,3,7]], remove: [] },
    // 10
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,3,1,4]], remove: [] },
    // 11
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,0,3,2]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,0,5,2]], remove: [] },
    // 13
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[2,4,2,4]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,3,4,3]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,4,3,6]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

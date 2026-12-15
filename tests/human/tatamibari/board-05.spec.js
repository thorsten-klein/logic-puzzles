// Tatamibari, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tatamibari', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidGF0YW1pYmFyaSIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjAyMTAwMDAwMjAyMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDEwMDAwMDAwMjAwMDAwMTAwMDEwMDAwMDAwMTAzMDAwMTMyMDMwMjAwMDIwMCJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,0,1]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[7,7,7,8]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[7,0,8,0]], remove: [] },
    // 4
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,2,2,4]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[1,0,1,1]], remove: [] },
    // 6
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,0,3,1]], remove: [] },
    // 7
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,7,6,8]], remove: [] },
    // 8
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,5,2,8]], remove: [] },
    // 9
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[4,0,5,1]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,6,0]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,2,6,5]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,6,4,8]], remove: [] },
    // 13
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,6,7,6]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,2,8,4]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[7,5,7,5]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,1,8,1]], remove: [] },
    // 17
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[8,5,8,8]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

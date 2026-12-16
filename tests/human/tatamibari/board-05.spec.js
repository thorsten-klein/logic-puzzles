// Tatamibari, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tatamibari', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidGF0YW1pYmFyaSIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjAwMDAzMDAwMTMwMDAwMDAwMDEzMDAwMDAwMTAwMDAwMDAwMDMwMjAyMDAyMDAwMDAwMDAwMDAwMDAzMDAwMDAwMDAwMDIwMTAwMDExMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,1,0]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[2,0,2,0]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[8,8,8,8]], remove: [] },
    // 4
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,3,6]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,1,3,3]], remove: [] },
    // 6
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,7,1,8]], remove: [] },
    // 7
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,7,3,8]], remove: [] },
    // 8
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,5,8,7]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[7,8,7,8]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[8,4,8,4]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,5,6,8]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[4,3,4,4]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[4,1,4,2]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,0,8,3]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[3,0,4,0]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,4,7,4]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

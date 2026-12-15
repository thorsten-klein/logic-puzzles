// Tatamibari, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tatamibari', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGF0YW1pYmFyaSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDAzMDAwMDAzMDAwMDExMDAwMDAyMDEifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[3,0,3,0]], remove: [] },
    // 2
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,2,1]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[3,1,3,1]], remove: [] },
    // 4
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,2,3,4]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[4,4,4,4]], remove: [] },
    // 6
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,0,4,3]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

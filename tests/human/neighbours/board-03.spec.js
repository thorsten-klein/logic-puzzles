// Neighbours, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjQwNHowMzAwMDAwMDUwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[12,17,22,23,24]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[5,10,15,20,21]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[0,1,6,11,16]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[3,4,9,14,19]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[2,7,8,13,18]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

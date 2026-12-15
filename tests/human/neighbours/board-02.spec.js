// Neighbours, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ino0MDAzMDAwMDAwMzAwMDA1MDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,5,6,7,12]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[10,11,15,20,21]], remove: [] },
    // 3
    { hint: "No simple step is left. Here is one piece.",
      add: [[1,2,3,8,13]], remove: [] },
    // 4
    { hint: "No simple step is left. Here is one piece.",
      add: [[4,9,14,19,24]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[16,17,18,22,23]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

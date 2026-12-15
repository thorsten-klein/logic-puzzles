// Neighbours, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjQwMDAwMzAwejAwMDQwMDUwMDA0MDAwNjA1MDAwMDAwMDAzMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,1,2,3]], remove: [] },
    // 2
    { hint: "No simple step is left. Here is one piece.",
      add: [[5,11,16,17]], remove: [] },
    // 3
    { hint: "No simple step is left. Here is one piece.",
      add: [[8,14,20,26]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[4,9,10,15]], remove: [] },
    // 5
    { hint: "No simple step is left. Here is one piece.",
      add: [[6,7,12,13]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[18,19,24,30]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[25,31,32,33]], remove: [] },
    // 8
    { hint: "No simple step is left. Here is one piece.",
      add: [[21,22,23,27]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[28,29,34,35]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

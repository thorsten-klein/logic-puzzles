// Neighbours, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAwMDAwMDMwMHowMDAzNDAifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[4,8,12,13]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[0,1,5,9]], remove: [] },
    // 3
    { hint: "Suppose the piece of the clue at C2 is C1, D1, C2, C3. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[2,3,6,7]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[10,11,14,15]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

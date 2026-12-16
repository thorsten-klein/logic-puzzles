// Neighbours, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjB6NDMwMDAwMHowMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[3,7,11,15]], remove: [] },
    // 2
    { hint: "Suppose the piece of the clue at B1 is A1, B1, A2, B2. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[0,1,4,8]], remove: [] },
    // 3
    { hint: "Suppose the piece of the clue at C1 is C1, C2, C3, C4. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[2,5,6,10]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[9,12,13,14]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

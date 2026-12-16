// Neighbours, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjA0MDAwMDAwMDB6NTAwMDQwMDAwMDA0MDAifX0',
  steps: [
    // 1
    { hint: "Suppose the piece of the clue at A3 is A2, B2, C2, D2, A3. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[0,5,6,7,10]], remove: [] },
    // 2
    { hint: "Suppose the piece of the clue at B1 is B1, C1, D1, E1, D2. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[1,2,3,4,9]], remove: [] },
    // 3
    { hint: "Suppose the piece of the clue at B3 is D2, B3, C3, D3, E3. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[8,11,12,13,18]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[15,16,17,20,21]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[14,19,22,23,24]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

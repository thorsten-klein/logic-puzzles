// Neighbours, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjB6NTAzMDUwMDA1MDAwMDAwMDAwMDYwMDAwMHo0MDAwMDQwMCIsInByZXNldCI6W1sxOSwyNSwyNiwyN11dfX0',
  steps: [
    // 1
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[6,12,18,24]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[30,31,32,33]], remove: [] },
    // 3
    { hint: "Suppose the piece of the clue at B1 is A1, B1, B2, B3. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[0,1,7,8]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[2,3,9,15]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[4,5,11,17]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[10,16,22,23]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[13,14,20,21]], remove: [] },
    // 8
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

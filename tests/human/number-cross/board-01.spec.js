// Number Cross, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo0LCJnIjoiMjY2ODM1NTczNzgyMTY1OCIsInIiOiIyMCwyMCwxMyw3IiwiYyI6IjcsMTcsMTksMTcifX0',
  steps: [
    // 1
    { hint: "Row 1 can only sum to 20 if these cells stay white.",
      set: [[1,2],[2,2],[3,2]] },
    // 2
    { hint: "Row 1 can only sum to 20 if these cells are shaded.",
      set: [[0,1]] },
    // 3
    { hint: "Row 2 can only sum to 20 if these cells stay white.",
      set: [[4,2],[5,2],[6,2],[7,2]] },
    // 4
    { hint: "Row 3 can only sum to 13 if these cells stay white.",
      set: [[10,2]] },
    // 5
    { hint: "Row 3 can only sum to 13 if these cells are shaded.",
      set: [[9,1]] },
    // 6
    { hint: "Row 3 can only sum to 13 if these cells stay white.",
      set: [[8,2],[11,2]] },
    // 7
    { hint: "Row 4 can only sum to 7 if these cells are shaded.",
      set: [[15,1]] },
    // 8
    { hint: "Row 4 can only sum to 7 if these cells stay white.",
      set: [[13,2]] },
    // 9
    { hint: "Row 4 can only sum to 7 if these cells are shaded.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

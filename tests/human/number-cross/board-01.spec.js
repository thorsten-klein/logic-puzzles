// Number Cross, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo0LCJnIjoiMjI5NDg3NjQ2MTk4MjU4MyIsInIiOiI4LDIxLDE4LDEwIiwiYyI6IjEyLDE1LDE1LDE1In19',
  steps: [
    // 1
    { hint: "Row 1 can only sum to 8 if these cells are shaded.",
      set: [[2,1]] },
    // 2
    { hint: "Row 1 can only sum to 8 if these cells stay white.",
      set: [[0,2],[1,2],[3,2]] },
    // 3
    { hint: "Row 2 can only sum to 21 if these cells stay white.",
      set: [[4,2],[5,2],[6,2]] },
    // 4
    { hint: "Row 2 can only sum to 21 if these cells are shaded.",
      set: [[7,1]] },
    // 5
    { hint: "Row 3 can only sum to 18 if these cells stay white.",
      set: [[10,2],[11,2]] },
    // 6
    { hint: "Row 3 can only sum to 18 if these cells are shaded.",
      set: [[8,1]] },
    // 7
    { hint: "Row 3 can only sum to 18 if these cells stay white.",
      set: [[9,2]] },
    // 8
    { hint: "Column 1 can only sum to 12 if these cells stay white.",
      set: [[12,2]] },
    // 9
    { hint: "Column 2 can only sum to 15 if these cells stay white.",
      set: [[13,2]] },
    // 10
    { hint: "Row 4 can only sum to 10 if these cells are shaded.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

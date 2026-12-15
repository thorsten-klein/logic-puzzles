// Number Cross, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo1LCJnIjoiOTM2NDM3ODgxNDg0MjI3MTU3NjcxMjI5NiIsInIiOiIxOCwyMSw2LDE0LDE4IiwiYyI6IjExLDEyLDE2LDE4LDIwIn19',
  steps: [
    // 1
    { hint: "Row 1 can only sum to 18 if these cells stay white.",
      set: [[0,2]] },
    // 2
    { hint: "Row 2 can only sum to 21 if these cells stay white.",
      set: [[6,2],[7,2]] },
    // 3
    { hint: "Row 2 can only sum to 21 if these cells are shaded.",
      set: [[5,1]] },
    // 4
    { hint: "Row 2 can only sum to 21 if these cells stay white.",
      set: [[8,2],[9,2]] },
    // 5
    { hint: "Row 3 can only sum to 6 if these cells are shaded.",
      set: [[10,1],[14,1]] },
    // 6
    { hint: "Row 3 can only sum to 6 if these cells stay white.",
      set: [[11,2]] },
    // 7
    { hint: "Row 5 can only sum to 18 if these cells stay white.",
      set: [[23,2],[24,2]] },
    // 8
    { hint: "Column 1 can only sum to 11 if these cells stay white.",
      set: [[15,2],[20,2]] },
    // 9
    { hint: "Column 2 can only sum to 12 if these cells are shaded.",
      set: [[1,1],[16,1],[21,1]] },
    // 10
    { hint: "Row 1 can only sum to 18 if these cells stay white.",
      set: [[2,2]] },
    // 11
    { hint: "Row 1 can only sum to 18 if these cells are shaded.",
      set: [[3,1]] },
    // 12
    { hint: "Row 1 can only sum to 18 if these cells stay white.",
      set: [[4,2]] },
    // 13
    { hint: "Row 5 can only sum to 18 if these cells stay white.",
      set: [[22,2]] },
    // 14
    { hint: "Column 3 can only sum to 16 if these cells are shaded.",
      set: [[12,1],[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

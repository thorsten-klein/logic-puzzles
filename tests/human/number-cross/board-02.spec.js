// Number Cross, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo1LCJnIjoiNDE3MzgzOTkzOTI1MTg1MTkxNzIzODM2NyIsInIiOiI4LDE4LDIwLDExLDI0IiwiYyI6IjEwLDMyLDEsMTcsMjEifX0',
  steps: [
    // 1
    { hint: "Row 3 can only sum to 20 if these cells stay white.",
      set: [[10,2],[11,2],[13,2],[14,2]] },
    // 2
    { hint: "Row 3 can only sum to 20 if these cells are shaded.",
      set: [[12,1]] },
    // 3
    { hint: "Row 5 can only sum to 24 if these cells stay white.",
      set: [[21,2],[23,2],[24,2]] },
    // 4
    { hint: "Column 1 can only sum to 10 if these cells stay white.",
      set: [[0,2]] },
    // 5
    { hint: "Row 1 can only sum to 8 if these cells are shaded.",
      set: [[2,1],[4,1]] },
    // 6
    { hint: "Row 1 can only sum to 8 if these cells stay white.",
      set: [[1,2],[3,2]] },
    // 7
    { hint: "Column 2 can only sum to 32 if these cells stay white.",
      set: [[6,2],[16,2]] },
    // 8
    { hint: "Row 4 can only sum to 11 if these cells are shaded.",
      set: [[18,1]] },
    // 9
    { hint: "Column 3 can only sum to 1 if these cells are shaded.",
      set: [[7,1],[22,1]] },
    // 10
    { hint: "Row 2 can only sum to 18 if these cells stay white.",
      set: [[9,2]] },
    // 11
    { hint: "Row 2 can only sum to 18 if these cells are shaded.",
      set: [[5,1],[8,1]] },
    // 12
    { hint: "Row 5 can only sum to 24 if these cells stay white.",
      set: [[20,2]] },
    // 13
    { hint: "Column 1 can only sum to 10 if these cells stay white.",
      set: [[15,2]] },
    // 14
    { hint: "Row 4 can only sum to 11 if these cells are shaded.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Number Cross, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo3LCJnIjoiNzY0MTgyNTcxMzY3MTcxNDIxMTgyMzI4NjQ5NzM3Mzg3OTc0NDU0NTU4Mzc4OTI4MSIsInIiOiIyNSwzMSw3LDE1LDM1LDIwLDI1IiwiYyI6IjI0LDI4LDE4LDI5LDE4LDExLDMwIn19',
  steps: [
    // 1
    { hint: "Row 2 can only sum to 31 if these cells stay white.",
      set: [[7,2],[9,2],[10,2],[11,2],[13,2]] },
    // 2
    { hint: "Row 3 can only sum to 7 if these cells are shaded.",
      set: [[19,1]] },
    // 3
    { hint: "Column 1 can only sum to 24 if these cells stay white.",
      set: [[0,2]] },
    // 4
    { hint: "Column 2 can only sum to 28 if these cells stay white.",
      set: [[1,2],[15,2],[29,2],[36,2],[43,2]] },
    // 5
    { hint: "Column 2 can only sum to 28 if these cells are shaded.",
      set: [[8,1],[22,1]] },
    // 6
    { hint: "Row 2 can only sum to 31 if these cells stay white.",
      set: [[12,2]] },
    // 7
    { hint: "Column 4 can only sum to 29 if these cells stay white.",
      set: [[31,2],[45,2]] },
    // 8
    { hint: "Column 7 can only sum to 30 if these cells stay white.",
      set: [[41,2]] },
    // 9
    { hint: "Suppose A7 is a white cell.\nThen C7 and F7 are shaded cells, since row 7 can only sum to 25 if these cells are shaded.\nThen C4 is a white cell, since column 3 can only sum to 18 if these cells stay white.\nThen F4 is a shaded cell, since row 4 can only sum to 15 if these cells are shaded.\nNow a rule is broken at A7, B7, C7, D7, E7, F7 and G7: Row 7 can only sum to 25 if these cells stay white.\nThat is not possible, so A7 must be a shaded cell.",
      set: [[42,1]] },
    // 10
    { hint: "Column 1 can only sum to 24 if these cells stay white.",
      set: [[21,2],[28,2],[35,2]] },
    // 11
    { hint: "Row 6 can only sum to 20 if these cells are shaded.",
      set: [[37,1],[39,1],[40,1]] },
    // 12
    { hint: "Row 6 can only sum to 20 if these cells stay white.",
      set: [[38,2]] },
    // 13
    { hint: "Column 1 can only sum to 24 if these cells are shaded.",
      set: [[14,1]] },
    // 14
    { hint: "Column 4 can only sum to 29 if these cells are shaded.",
      set: [[24,1]] },
    // 15
    { hint: "Column 4 can only sum to 29 if these cells stay white.",
      set: [[3,2],[17,2]] },
    // 16
    { hint: "Suppose E3 is a white cell.\nThen C3 and G3 are shaded cells, since row 3 can only sum to 7 if these cells are shaded.\nThen G4 and G5 are white cells, since column 7 can only sum to 30 if these cells stay white.\nNow a rule is broken at A3, B3, C3, D3, E3, F3 and G3: Row 3 can only sum to 7 if these cells stay white.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[18,1]] },
    // 17
    { hint: "Suppose C1 is a shaded cell.\nThen E1 and G1 are white cells, since row 1 can only sum to 25 if these cells stay white.\nThen C4 and C7 are white cells, since column 3 can only sum to 18 if these cells stay white.\nThen E4 and E5 are shaded cells, since column 5 can only sum to 18 if these cells are shaded.\nNow a rule is broken at A1, B1, C1, D1, E1, F1 and G1: Row 1 can only sum to 25 if these cells stay white.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 18
    { hint: "Row 1 can only sum to 25 if these cells are shaded.",
      set: [[4,1]] },
    // 19
    { hint: "Row 1 can only sum to 25 if these cells stay white.",
      set: [[5,2],[6,2]] },
    // 20
    { hint: "Column 5 can only sum to 18 if these cells stay white.",
      set: [[25,2],[32,2]] },
    // 21
    { hint: "Row 4 can only sum to 15 if these cells are shaded.",
      set: [[26,1]] },
    // 22
    { hint: "Row 4 can only sum to 15 if these cells stay white.",
      set: [[23,2]] },
    // 23
    { hint: "Row 4 can only sum to 15 if these cells are shaded.",
      set: [[27,1]] },
    // 24
    { hint: "Column 3 can only sum to 18 if these cells are shaded.",
      set: [[44,1]] },
    // 25
    { hint: "Row 7 can only sum to 25 if these cells stay white.",
      set: [[47,2]] },
    // 26
    { hint: "Row 7 can only sum to 25 if these cells are shaded.",
      set: [[46,1]] },
    // 27
    { hint: "Row 7 can only sum to 25 if these cells stay white.",
      set: [[48,2]] },
    // 28
    { hint: "Column 3 can only sum to 18 if these cells stay white.",
      set: [[30,2]] },
    // 29
    { hint: "Row 5 can only sum to 35 if these cells are shaded.",
      set: [[33,1]] },
    // 30
    { hint: "Row 5 can only sum to 35 if these cells stay white.",
      set: [[34,2]] },
    // 31
    { hint: "Column 3 can only sum to 18 if these cells are shaded.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

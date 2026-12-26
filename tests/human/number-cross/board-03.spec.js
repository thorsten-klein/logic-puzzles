// Number Cross, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo3LCJnIjoiNDQ4Mzc1NDU5ODI3NzgyMjc1NDkyMzYzNjE1MzM0NTQyNTgyMzg0OTQ3OTc1MzE4NCIsInIiOiIyOCwxOSwxMywxMywxOCwyOSwzNyIsImMiOiIxNiwyOSwyNiwyNCwyMiwyMiwxOCJ9fQ',
  steps: [
    // 1
    { hint: "Row 1 can only sum to 28 if these cells stay white.",
      set: [[2,2]] },
    // 2
    { hint: "Row 6 can only sum to 29 if these cells stay white.",
      set: [[39,2]] },
    // 3
    { hint: "Row 7 can only sum to 37 if these cells stay white.",
      set: [[42,2],[43,2],[44,2],[45,2],[46,2],[47,2],[48,2]] },
    // 4
    { hint: "Column 2 can only sum to 29 if these cells stay white.",
      set: [[8,2]] },
    // 5
    { hint: "Column 4 can only sum to 24 if these cells stay white.",
      set: [[17,2],[24,2],[31,2],[38,2]] },
    // 6
    { hint: "Row 3 can only sum to 13 if these cells are shaded.",
      set: [[19,1]] },
    // 7
    { hint: "Column 4 can only sum to 24 if these cells are shaded.",
      set: [[3,1]] },
    // 8
    { hint: "Row 1 can only sum to 28 if these cells stay white.",
      set: [[4,2],[5,2]] },
    // 9
    { hint: "Column 4 can only sum to 24 if these cells stay white.",
      set: [[10,2]] },
    // 10
    { hint: "Column 5 can only sum to 22 if these cells are shaded.",
      set: [[11,1]] },
    // 11
    { hint: "Column 5 can only sum to 22 if these cells stay white.",
      set: [[18,2]] },
    // 12
    { hint: "Row 3 can only sum to 13 if these cells are shaded.",
      set: [[16,1]] },
    // 13
    { hint: "Column 5 can only sum to 22 if these cells are shaded.",
      set: [[32,1]] },
    // 14
    { hint: "Column 5 can only sum to 22 if these cells stay white.",
      set: [[25,2]] },
    // 15
    { hint: "Suppose A2 is a white cell.\nThen C2, F2 and G2 are shaded cells, since row 2 can only sum to 19 if these cells are shaded.\nNow a rule is broken at A2, B2, C2, D2, E2, F2 and G2: Row 2 can only sum to 19 if these cells are shaded. So A2 is a shaded cell.",
      set: [[7,1]] },
    // 16
    { hint: "Suppose F2 is a white cell.\nThen C2 and G2 are shaded cells, since row 2 can only sum to 19 if these cells are shaded.\nNow a rule is broken at A2, B2, C2, D2, E2, F2 and G2: Row 2 can only sum to 19 if these cells are shaded. So F2 is a shaded cell.",
      set: [[12,1]] },
    // 17
    { hint: "Suppose F4 is a white cell.\nThen A4, B4, C4 and G4 are shaded cells, since row 4 can only sum to 13 if these cells are shaded.\nNow a rule is broken at A4, B4, C4, D4, E4, F4 and G4: Row 4 can only sum to 13 if these cells are shaded. So F4 is a shaded cell.",
      set: [[26,1]] },
    // 18
    { hint: "Column 6 can only sum to 22 if these cells stay white.",
      set: [[33,2],[40,2]] },
    // 19
    { hint: "Suppose C5 is a shaded cell.\nThen C2 and C6 are white cells, since column 3 can only sum to 26 if these cells stay white.\nNow a rule is broken at C1, C2, C3, C4, C5, C6 and C7: Column 3 can only sum to 26 if these cells are shaded. So C5 is a white cell.",
      set: [[30,2]] },
    // 20
    { hint: "Row 5 can only sum to 18 if these cells are shaded.",
      set: [[34,1]] },
    // 21
    { hint: "Row 5 can only sum to 18 if these cells stay white.",
      set: [[29,2]] },
    // 22
    { hint: "Row 5 can only sum to 18 if these cells are shaded.",
      set: [[28,1]] },
    // 23
    { hint: "Suppose G1 is a shaded cell.\nThen G2 and G6 are white cells, since column 7 can only sum to 18 if these cells stay white.\nNow a rule is broken at G1, G2, G3, G4, G5, G6 and G7: Column 7 can only sum to 18 if these cells are shaded. So G1 is a white cell.",
      set: [[6,2]] },
    // 24
    { hint: "Suppose A4 is a shaded cell.\nThen A1, A3 and A6 are white cells, since column 1 can only sum to 16 if these cells stay white.\nNow a rule is broken at A1, A2, A3, A4, A5, A6 and A7: Column 1 can only sum to 16 if these cells are shaded. So A4 is a white cell.",
      set: [[21,2]] },
    // 25
    { hint: "Row 4 can only sum to 13 if these cells are shaded.",
      set: [[22,1]] },
    // 26
    { hint: "Column 2 can only sum to 29 if these cells stay white.",
      set: [[1,2],[15,2],[36,2]] },
    // 27
    { hint: "Row 1 can only sum to 28 if these cells are shaded.",
      set: [[0,1]] },
    // 28
    { hint: "Column 1 can only sum to 16 if these cells stay white.",
      set: [[14,2],[35,2]] },
    // 29
    { hint: "Row 3 can only sum to 13 if these cells are shaded.",
      set: [[20,1]] },
    // 30
    { hint: "Row 6 can only sum to 29 if these cells are shaded.",
      set: [[37,1]] },
    // 31
    { hint: "Row 6 can only sum to 29 if these cells stay white.",
      set: [[41,2]] },
    // 32
    { hint: "Column 3 can only sum to 26 if these cells stay white.",
      set: [[9,2]] },
    // 33
    { hint: "Row 2 can only sum to 19 if these cells are shaded.",
      set: [[13,1]] },
    // 34
    { hint: "Column 3 can only sum to 26 if these cells are shaded.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

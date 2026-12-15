// Number Cross, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo4LCJnIjoiNzI5Nzg3MzUzMzUxMzUxNTUyNTQ3NTY2MzQyNjY3NDQ5MjgzODMxNjU4NjM2MjI1Njc1OTYzMjkyNDM0MjUzOCIsInIiOiIzMSw5LDI3LDE2LDE0LDEyLDM5LDIwIiwiYyI6IjYsMTEsMzUsMzcsMjMsMTcsMTIsMjcifX0',
  steps: [
    // 1
    { hint: "Row 7 can only sum to 39 if these cells stay white.",
      set: [[51,2],[55,2]] },
    // 2
    { hint: "Column 1 can only sum to 6 if these cells are shaded.",
      set: [[0,1],[32,1]] },
    // 3
    { hint: "Column 3 can only sum to 35 if these cells stay white.",
      set: [[2,2]] },
    // 4
    { hint: "Column 4 can only sum to 37 if these cells stay white.",
      set: [[3,2],[11,2],[19,2],[27,2],[35,2],[43,2],[59,2]] },
    // 5
    { hint: "Suppose C6 is a white cell.\nThen A6, B6, E6 and H6 are shaded cells, since row 6 can only sum to 12 if these cells are shaded.\nThen F6 and G6 are white cells, since row 6 can only sum to 12 if these cells stay white.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6 and H6: Row 6 can only sum to 12 if these cells stay white.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[42,1]] },
    // 6
    { hint: "Column 3 can only sum to 35 if these cells stay white.",
      set: [[10,2],[18,2],[34,2],[50,2],[58,2]] },
    // 7
    { hint: "Row 2 can only sum to 9 if these cells are shaded.",
      set: [[13,1],[15,1]] },
    // 8
    { hint: "Row 5 can only sum to 14 if these cells are shaded.",
      set: [[36,1],[39,1]] },
    // 9
    { hint: "Column 3 can only sum to 35 if these cells are shaded.",
      set: [[26,1]] },
    // 10
    { hint: "Suppose G2 is a white cell.\nThen A2, B2 and E2 are shaded cells, since row 2 can only sum to 9 if these cells are shaded.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2 and H2: Row 2 can only sum to 9 if these cells stay white.\nThat is not possible, so G2 must be a shaded cell.",
      set: [[14,1]] },
    // 11
    { hint: "Suppose A3 is a white cell.\nThen A2, A4, A6, A7 and A8 are shaded cells, since column 1 can only sum to 6 if these cells are shaded.\nThen B7, E7 and F7 are white cells, since row 7 can only sum to 39 if these cells stay white.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7 and A8: Column 1 can only sum to 6 if these cells stay white.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[16,1]] },
    // 12
    { hint: "Suppose F3 is a shaded cell.\nThen E3, G3 and H3 are white cells, since row 3 can only sum to 27 if these cells stay white.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3 and H3: Row 3 can only sum to 27 if these cells stay white.\nThat is not possible, so F3 must be a white cell.",
      set: [[21,2]] },
    // 13
    { hint: "Suppose E3 is a shaded cell.\nThen B3, G3 and H3 are white cells, since row 3 can only sum to 27 if these cells stay white.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3 and H3: Row 3 can only sum to 27 if these cells stay white.\nThat is not possible, so E3 must be a white cell.",
      set: [[20,2]] },
    // 14
    { hint: "Suppose B3 is a white cell.\nThen G3 and H3 are shaded cells, since row 3 can only sum to 27 if these cells are shaded.\nThen G4 is a white cell, since column 7 can only sum to 12 if these cells stay white.\nThen H1, H6 and H8 are white cells, since column 8 can only sum to 27 if these cells stay white.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3 and H3: Row 3 can only sum to 27 if these cells stay white.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[17,1]] },
    // 15
    { hint: "Suppose B7 is a shaded cell.\nThen A7, E7, F7 and G7 are white cells, since row 7 can only sum to 39 if these cells stay white.\nThen A2, A4, A6 and A8 are shaded cells, since column 1 can only sum to 6 if these cells are shaded.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7 and H7: Row 7 can only sum to 39 if these cells stay white.\nThat is not possible, so B7 must be a white cell.",
      set: [[49,2]] },
    // 16
    { hint: "Column 2 can only sum to 11 if these cells are shaded.",
      set: [[41,1]] },
    // 17
    { hint: "Suppose F7 is a shaded cell.\nThen A7 and E7 are white cells, since row 7 can only sum to 39 if these cells stay white.\nThen A2, A4, A6 and A8 are shaded cells, since column 1 can only sum to 6 if these cells are shaded.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7 and H7: Row 7 can only sum to 39 if these cells stay white.\nThat is not possible, so F7 must be a white cell.",
      set: [[53,2]] },
    // 18
    { hint: "Suppose G7 is a white cell.\nThen A7 and E7 are shaded cells, since row 7 can only sum to 39 if these cells are shaded.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7 and H7: Row 7 can only sum to 39 if these cells stay white.\nThat is not possible, so G7 must be a shaded cell.",
      set: [[54,1]] },
    // 19
    { hint: "Suppose A8 is a white cell.\nThen A6 and A7 are shaded cells, since column 1 can only sum to 6 if these cells are shaded.\nThen E7 is a white cell, since row 7 can only sum to 39 if these cells stay white.\nThen A2 and A4 are white cells, since column 1 can only sum to 6 if these cells stay white.\nThen B2 and E2 are shaded cells, since row 2 can only sum to 9 if these cells are shaded.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7 and A8: Column 1 can only sum to 6 if these cells stay white.\nThat is not possible, so A8 must be a shaded cell.",
      set: [[56,1]] },
    // 20
    { hint: "Suppose B2 is a white cell.\nThen A2 and E2 are shaded cells, since row 2 can only sum to 9 if these cells are shaded.\nThen B1, B4, B5 and B8 are shaded cells, since column 2 can only sum to 11 if these cells are shaded.\nThen F5 is a white cell, since row 5 can only sum to 14 if these cells stay white.\nThen H8 is a white cell, since row 8 can only sum to 20 if these cells stay white.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7 and B8: Column 2 can only sum to 11 if these cells stay white.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[9,1]] },
    // 21
    { hint: "Suppose G6 is a shaded cell.\nThen G3 is a white cell, since column 7 can only sum to 12 if these cells stay white.\nThen H3 is a shaded cell, since row 3 can only sum to 27 if these cells are shaded.\nThen H1, H6 and H8 are white cells, since column 8 can only sum to 27 if these cells stay white.\nThen A6 and E6 are shaded cells, since row 6 can only sum to 12 if these cells are shaded.\nThen H4 is a shaded cell, since column 8 can only sum to 27 if these cells are shaded.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6 and H6: Row 6 can only sum to 12 if these cells stay white.\nThat is not possible, so G6 must be a white cell.",
      set: [[46,2]] },
    // 22
    { hint: "Suppose E6 is a white cell.\nThen A6, F6 and H6 are shaded cells, since row 6 can only sum to 12 if these cells are shaded.\nThen H3 and H8 are white cells, since column 8 can only sum to 27 if these cells stay white.\nThen G3 is a shaded cell, since row 3 can only sum to 27 if these cells are shaded.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6 and H6: Row 6 can only sum to 12 if these cells stay white.\nThat is not possible, so E6 must be a shaded cell.",
      set: [[44,1]] },
    // 23
    { hint: "Suppose F6 is a shaded cell.\nThen A6 and H6 are white cells, since row 6 can only sum to 12 if these cells stay white.\nThen A2, A4 and A7 are shaded cells, since column 1 can only sum to 6 if these cells are shaded.\nThen E2 is a white cell, since row 2 can only sum to 9 if these cells stay white.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6 and H6: Row 6 can only sum to 12 if these cells stay white.\nThat is not possible, so F6 must be a white cell.",
      set: [[45,2]] },
    // 24
    { hint: "Suppose B5 is a shaded cell.\nThen F5 is a white cell, since row 5 can only sum to 14 if these cells stay white.\nThen F1, F4 and F8 are shaded cells, since column 6 can only sum to 17 if these cells are shaded.\nThen E1 and H1 are white cells, since row 1 can only sum to 31 if these cells stay white.\nThen G5 is a shaded cell, since row 5 can only sum to 14 if these cells are shaded.\nThen H8 is a white cell, since row 8 can only sum to 20 if these cells stay white.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7 and F8: Column 6 can only sum to 17 if these cells stay white.\nThat is not possible, so B5 must be a white cell.",
      set: [[33,2]] },
    // 25
    { hint: "Row 5 can only sum to 14 if these cells are shaded.",
      set: [[37,1]] },
    // 26
    { hint: "Row 5 can only sum to 14 if these cells stay white.",
      set: [[38,2]] },
    // 27
    { hint: "Column 2 can only sum to 11 if these cells are shaded.",
      set: [[25,1],[57,1]] },
    // 28
    { hint: "Row 8 can only sum to 20 if these cells stay white.",
      set: [[63,2]] },
    // 29
    { hint: "Column 2 can only sum to 11 if these cells stay white.",
      set: [[1,2]] },
    // 30
    { hint: "Suppose H1 is a shaded cell.\nThen E1 and F1 are white cells, since row 1 can only sum to 31 if these cells stay white.\nThen F4 and F8 are shaded cells, since column 6 can only sum to 17 if these cells are shaded.\nThen H3 is a white cell, since column 8 can only sum to 27 if these cells stay white.\nNow a rule is broken at A1, B1, C1, D1, E1, F1, G1 and H1: Row 1 can only sum to 31 if these cells stay white.\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 31
    { hint: "Column 8 can only sum to 27 if these cells are shaded.",
      set: [[23,1]] },
    // 32
    { hint: "Row 3 can only sum to 27 if these cells stay white.",
      set: [[22,2]] },
    // 33
    { hint: "Column 7 can only sum to 12 if these cells are shaded.",
      set: [[30,1]] },
    // 34
    { hint: "Column 8 can only sum to 27 if these cells stay white.",
      set: [[47,2]] },
    // 35
    { hint: "Row 6 can only sum to 12 if these cells are shaded.",
      set: [[40,1]] },
    // 36
    { hint: "Column 8 can only sum to 27 if these cells are shaded.",
      set: [[31,1]] },
    // 37
    { hint: "Row 4 can only sum to 16 if these cells stay white.",
      set: [[29,2]] },
    // 38
    { hint: "Row 4 can only sum to 16 if these cells are shaded.",
      set: [[28,1]] },
    // 39
    { hint: "Row 4 can only sum to 16 if these cells stay white.",
      set: [[24,2]] },
    // 40
    { hint: "Column 1 can only sum to 6 if these cells are shaded.",
      set: [[48,1]] },
    // 41
    { hint: "Row 7 can only sum to 39 if these cells stay white.",
      set: [[52,2]] },
    // 42
    { hint: "Column 1 can only sum to 6 if these cells stay white.",
      set: [[8,2]] },
    // 43
    { hint: "Row 2 can only sum to 9 if these cells are shaded.",
      set: [[12,1]] },
    // 44
    { hint: "Column 5 can only sum to 23 if these cells stay white.",
      set: [[4,2],[60,2]] },
    // 45
    { hint: "Row 1 can only sum to 31 if these cells are shaded.",
      set: [[5,1],[6,1]] },
    // 46
    { hint: "Row 8 can only sum to 20 if these cells are shaded.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

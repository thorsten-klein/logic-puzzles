// Number Cross, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo5LCJnIjoiNDc3MjM2NjkxMTYzNDkzMzU1NTU3ODU2MjM4MTE0OTgzNDM4OTE2MTY5MTcyODk5MTgxODQ0MTk5MzQ0NTgyMTcyMTg3MzI1NTU3MzY4OTUxIiwiciI6IjMxLDI3LDI2LDIxLDMxLDQ3LDI4LDMxLDE4IiwiYyI6IjI0LDI4LDI4LDE5LDQzLDIzLDMyLDI3LDM2In19',
  steps: [
    // 1
    { hint: "Row 6 can only sum to 47 if these cells stay white.",
      set: [[45,2],[46,2],[47,2],[49,2],[51,2]] },
    // 2
    { hint: "Row 8 can only sum to 31 if these cells stay white.",
      set: [[64,2],[67,2],[68,2]] },
    // 3
    { hint: "Column 9 can only sum to 36 if these cells stay white.",
      set: [[8,2],[17,2],[26,2],[35,2],[44,2],[53,2],[62,2],[71,2],[80,2]] },
    // 4
    { hint: "Row 6 can only sum to 47 if these cells are shaded.",
      set: [[52,1]] },
    // 5
    { hint: "Suppose C5 is a shaded cell.\nThen A5, E5, F5 and H5 are white cells, since row 5 can only sum to 31 if these cells stay white.\nThen F9 is a shaded cell, since column 6 can only sum to 23 if these cells are shaded.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 can only sum to 31 if these cells stay white.\nThat is not possible, so C5 must be a white cell.",
      set: [[38,2]] },
    // 6
    { hint: "Suppose E5 is a shaded cell.\nThen A5, F5 and H5 are white cells, since row 5 can only sum to 31 if these cells stay white.\nThen E2 is a white cell, since column 5 can only sum to 43 if these cells stay white.\nThen F9 is a shaded cell, since column 6 can only sum to 23 if these cells are shaded.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 can only sum to 31 if these cells stay white.\nThat is not possible, so E5 must be a white cell.",
      set: [[40,2]] },
    // 7
    { hint: "Suppose H5 is a shaded cell.\nThen A5 and F5 are white cells, since row 5 can only sum to 31 if these cells stay white.\nThen F9 is a shaded cell, since column 6 can only sum to 23 if these cells are shaded.\nThen H1 is a white cell, since column 8 can only sum to 27 if these cells stay white.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 can only sum to 31 if these cells stay white.\nThat is not possible, so H5 must be a white cell.",
      set: [[43,2]] },
    // 8
    { hint: "Suppose B7 is a white cell.\nThen B1, B2, B3 and B9 are shaded cells, since column 2 can only sum to 28 if these cells are shaded.\nThen H1 is a white cell, since row 1 can only sum to 31 if these cells stay white.\nThen E2 is a white cell, since row 2 can only sum to 27 if these cells stay white.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8 and B9: Column 2 can only sum to 28 if these cells stay white.\nThat is not possible, so B7 must be a shaded cell.",
      set: [[55,1]] },
    // 9
    { hint: "Row 7 can only sum to 28 if these cells stay white.",
      set: [[56,2]] },
    // 10
    { hint: "Column 3 can only sum to 28 if these cells are shaded.",
      set: [[2,1],[20,1],[74,1]] },
    // 11
    { hint: "Row 1 can only sum to 31 if these cells stay white.",
      set: [[7,2]] },
    // 12
    { hint: "Suppose C2 is a white cell.\nThen C4 and C8 are shaded cells, since column 3 can only sum to 28 if these cells are shaded.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7, C8 and C9: Column 3 can only sum to 28 if these cells stay white.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[11,1]] },
    // 13
    { hint: "Column 3 can only sum to 28 if these cells stay white.",
      set: [[29,2]] },
    // 14
    { hint: "Column 3 can only sum to 28 if these cells are shaded.",
      set: [[65,1]] },
    // 15
    { hint: "Suppose F1 is a shaded cell.\nThen A1, B1, D1, E1 and G1 are white cells, since row 1 can only sum to 31 if these cells stay white.\nThen B2 is a shaded cell, since column 2 can only sum to 28 if these cells are shaded.\nNow a rule is broken at A1, B1, C1, D1, E1, F1, G1, H1 and I1: Row 1 can only sum to 31 if these cells stay white.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 16
    { hint: "Suppose G1 is a shaded cell.\nThen A1, B1, D1 and E1 are white cells, since row 1 can only sum to 31 if these cells stay white.\nThen B2 is a shaded cell, since column 2 can only sum to 28 if these cells are shaded.\nThen G4, G7 and G9 are white cells, since column 7 can only sum to 32 if these cells stay white.\nNow a rule is broken at A1, B1, C1, D1, E1, F1, G1, H1 and I1: Row 1 can only sum to 31 if these cells stay white.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 17
    { hint: "Suppose D1 is a shaded cell.\nThen B1 is a white cell, since row 1 can only sum to 31 if these cells stay white.\nThen B2 is a shaded cell, since column 2 can only sum to 28 if these cells are shaded.\nThen A1 and E1 are shaded cells, since row 1 can only sum to 31 if these cells are shaded.\nThen D2, E2 and H2 are white cells, since row 2 can only sum to 27 if these cells stay white.\nThen A5 is a white cell, since column 1 can only sum to 24 if these cells stay white.\nThen H7 is a shaded cell, since column 8 can only sum to 27 if these cells are shaded.\nNow a rule is broken at A1, B1, C1, D1, E1, F1, G1, H1 and I1: Row 1 can only sum to 31 if these cells stay white.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 18
    { hint: "Suppose F9 is a white cell.\nThen F2, F3, F4, F5 and F7 are shaded cells, since column 6 can only sum to 23 if these cells are shaded.\nThen E2 is a white cell, since row 2 can only sum to 27 if these cells stay white.\nThen A5 is a white cell, since row 5 can only sum to 31 if these cells stay white.\nThen G7 and H7 are white cells, since row 7 can only sum to 28 if these cells stay white.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8 and F9: Column 6 can only sum to 23 if these cells stay white.\nThat is not possible, so F9 must be a shaded cell.",
      set: [[77,1]] },
    // 19
    { hint: "Suppose E2 is a shaded cell.\nThen A2, B2, D2, F2, G2 and H2 are white cells, since row 2 can only sum to 27 if these cells stay white.\nThen B1 is a shaded cell, since column 2 can only sum to 28 if these cells are shaded.\nThen E4 and E9 are white cells, since column 5 can only sum to 43 if these cells stay white.\nThen F5 is a shaded cell, since column 6 can only sum to 23 if these cells are shaded.\nThen H7 is a shaded cell, since column 8 can only sum to 27 if these cells are shaded.\nThen A1 and E1 are white cells, since row 1 can only sum to 31 if these cells stay white.\nThen D4, F4, G4 and H4 are shaded cells, since row 4 can only sum to 21 if these cells are shaded.\nThen A5 is a white cell, since row 5 can only sum to 31 if these cells stay white.\nThen A7, D7, E7, F7 and G7 are white cells, since row 7 can only sum to 28 if these cells stay white.\nThen A3 and A9 are shaded cells, since column 1 can only sum to 24 if these cells are shaded.\nThen D3 is a white cell, since column 4 can only sum to 19 if these cells stay white.\nThen E3 is a shaded cell, since column 5 can only sum to 43 if these cells are shaded.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8 and F9: Column 6 can only sum to 23 if these cells stay white.\nThat is not possible, so E2 must be a white cell.",
      set: [[13,2]] },
    // 20
    { hint: "Suppose E4 is a white cell.\nThen D4, F4, G4 and H4 are shaded cells, since row 4 can only sum to 21 if these cells are shaded.\nThen D3 is a white cell, since column 4 can only sum to 19 if these cells stay white.\nThen E3 and E9 are shaded cells, since column 5 can only sum to 43 if these cells are shaded.\nThen G9 is a white cell, since column 7 can only sum to 32 if these cells stay white.\nThen E7 is a white cell, since column 5 can only sum to 43 if these cells stay white.\nThen E1 is a shaded cell, since column 5 can only sum to 43 if these cells are shaded.\nThen B1 is a white cell, since row 1 can only sum to 31 if these cells stay white.\nThen B2 is a shaded cell, since column 2 can only sum to 28 if these cells are shaded.\nThen A1 is a shaded cell, since row 1 can only sum to 31 if these cells are shaded.\nThen D2 and H2 are white cells, since row 2 can only sum to 27 if these cells stay white.\nThen A5 is a white cell, since column 1 can only sum to 24 if these cells stay white.\nThen H7 is a shaded cell, since column 8 can only sum to 27 if these cells are shaded.\nThen F5 is a shaded cell, since row 5 can only sum to 31 if these cells are shaded.\nThen A7, D7, F7 and G7 are white cells, since row 7 can only sum to 28 if these cells stay white.\nThen D9 is a shaded cell, since column 4 can only sum to 19 if these cells are shaded.\nThen F3 is a white cell, since column 6 can only sum to 23 if these cells stay white.\nThen H9 is a white cell, since column 8 can only sum to 27 if these cells stay white.\nThen A3 and B3 are shaded cells, since row 3 can only sum to 26 if these cells are shaded.\nThen A9 and B9 are shaded cells, since row 9 can only sum to 18 if these cells are shaded.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7, A8 and A9: Column 1 can only sum to 24 if these cells stay white.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[31,1]] },
    // 21
    { hint: "Suppose E3 is a shaded cell.\nThen E1, E7 and E9 are white cells, since column 5 can only sum to 43 if these cells stay white.\nThen B1 is a shaded cell, since row 1 can only sum to 31 if these cells are shaded.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 can only sum to 43 if these cells stay white.\nThat is not possible, so E3 must be a white cell.",
      set: [[22,2]] },
    // 22
    { hint: "Suppose E9 is a white cell.\nThen E1 and E7 are shaded cells, since column 5 can only sum to 43 if these cells are shaded.\nThen B1 is a white cell, since row 1 can only sum to 31 if these cells stay white.\nThen G7 and H7 are white cells, since row 7 can only sum to 28 if these cells stay white.\nThen B2 is a shaded cell, since column 2 can only sum to 28 if these cells are shaded.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7, E8 and E9: Column 5 can only sum to 43 if these cells stay white.\nThat is not possible, so E9 must be a shaded cell.",
      set: [[76,1]] },
    // 23
    { hint: "Column 5 can only sum to 43 if these cells stay white.",
      set: [[4,2],[58,2]] },
    // 24
    { hint: "Row 1 can only sum to 31 if these cells are shaded.",
      set: [[1,1]] },
    // 25
    { hint: "Row 1 can only sum to 31 if these cells stay white.",
      set: [[0,2]] },
    // 26
    { hint: "Suppose G9 is a shaded cell.\nThen A9, B9, D9 and H9 are white cells, since row 9 can only sum to 18 if these cells stay white.\nThen A5 is a shaded cell, since column 1 can only sum to 24 if these cells are shaded.\nThen G2, G3, G4, G5, G7 and G8 are white cells, since column 7 can only sum to 32 if these cells stay white.\nThen H7 is a shaded cell, since column 8 can only sum to 27 if these cells are shaded.\nThen D4 is a shaded cell, since row 4 can only sum to 21 if these cells are shaded.\nThen F5 is a white cell, since row 5 can only sum to 31 if these cells stay white.\nThen A7, D7 and F7 are white cells, since row 7 can only sum to 28 if these cells stay white.\nThen H8 is a shaded cell, since row 8 can only sum to 31 if these cells are shaded.\nNow a rule is broken at A9, B9, C9, D9, E9, F9, G9, H9 and I9: Row 9 can only sum to 18 if these cells stay white.\nThat is not possible, so G9 must be a white cell.",
      set: [[78,2]] },
    // 27
    { hint: "Suppose B2 is a shaded cell.\nThen D2 and H2 are white cells, since row 2 can only sum to 27 if these cells stay white.\nThen B3, B4, B5 and B9 are white cells, since column 2 can only sum to 28 if these cells stay white.\nThen H7 is a shaded cell, since column 8 can only sum to 27 if these cells are shaded.\nThen D4 is a shaded cell, since row 4 can only sum to 21 if these cells are shaded.\nThen A7, D7, F7 and G7 are white cells, since row 7 can only sum to 28 if these cells stay white.\nThen A9 and H9 are shaded cells, since row 9 can only sum to 18 if these cells are shaded.\nThen A5 is a white cell, since column 1 can only sum to 24 if these cells stay white.\nThen D3 is a white cell, since column 4 can only sum to 19 if these cells stay white.\nThen F5 is a shaded cell, since column 6 can only sum to 23 if these cells are shaded.\nThen H3 and H4 are white cells, since column 8 can only sum to 27 if these cells stay white.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3, H3 and I3: Row 3 can only sum to 26 if these cells stay white.\nThat is not possible, so B2 must be a white cell.",
      set: [[10,2]] },
    // 28
    { hint: "Suppose H2 is a white cell.\nThen D2, F2 and G2 are shaded cells, since row 2 can only sum to 27 if these cells are shaded.\nThen H7 is a shaded cell, since column 8 can only sum to 27 if these cells are shaded.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2 and I2: Row 2 can only sum to 27 if these cells stay white.\nThat is not possible, so H2 must be a shaded cell.",
      set: [[16,1]] },
    // 29
    { hint: "Suppose H3 is a shaded cell.\nThen H7 is a white cell, since column 8 can only sum to 27 if these cells stay white.\nThen H9 is a shaded cell, since column 8 can only sum to 27 if these cells are shaded.\nThen H4 is a white cell, since column 8 can only sum to 27 if these cells stay white.\nThen D4 is a shaded cell, since row 4 can only sum to 21 if these cells are shaded.\nThen D3 is a white cell, since column 4 can only sum to 19 if these cells stay white.\nThen H8 is a shaded cell, since column 8 can only sum to 27 if these cells are shaded.\nThen F3 is a shaded cell, since row 3 can only sum to 26 if these cells are shaded.\nThen G4 is a white cell, since row 4 can only sum to 21 if these cells stay white.\nThen G8 is a white cell, since row 8 can only sum to 31 if these cells stay white.\nThen G2 and G7 are shaded cells, since column 7 can only sum to 32 if these cells are shaded.\nThen D2 and F2 are white cells, since row 2 can only sum to 27 if these cells stay white.\nThen F4 is a shaded cell, since row 4 can only sum to 21 if these cells are shaded.\nThen F7 is a white cell, since row 7 can only sum to 28 if these cells stay white.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7, F8 and F9: Column 6 can only sum to 23 if these cells stay white.\nThat is not possible, so H3 must be a white cell.",
      set: [[25,2]] },
    // 30
    { hint: "Suppose F3 is a white cell.\nThen A3, B3 and D3 are shaded cells, since row 3 can only sum to 26 if these cells are shaded.\nThen A5 is a white cell, since column 1 can only sum to 24 if these cells stay white.\nThen B9 is a white cell, since column 2 can only sum to 28 if these cells stay white.\nThen D4 is a white cell, since column 4 can only sum to 19 if these cells stay white.\nThen F5 is a shaded cell, since column 6 can only sum to 23 if these cells are shaded.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3, H3 and I3: Row 3 can only sum to 26 if these cells stay white.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[23,1]] },
    // 31
    { hint: "Suppose F7 is a shaded cell.\nThen G7 and H7 are white cells, since row 7 can only sum to 28 if these cells stay white.\nThen F5 is a white cell, since column 6 can only sum to 23 if these cells stay white.\nThen H4, H8 and H9 are shaded cells, since column 8 can only sum to 27 if these cells are shaded.\nThen A5 is a shaded cell, since row 5 can only sum to 31 if these cells are shaded.\nThen A7 and D7 are shaded cells, since row 7 can only sum to 28 if these cells are shaded.\nThen G8 is a white cell, since row 8 can only sum to 31 if these cells stay white.\nThen A3 and A9 are white cells, since column 1 can only sum to 24 if these cells stay white.\nThen F2 and F4 are shaded cells, since column 6 can only sum to 23 if these cells are shaded.\nThen G2, G3 and G4 are shaded cells, since column 7 can only sum to 32 if these cells are shaded.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2 and I2: Row 2 can only sum to 27 if these cells stay white.\nThat is not possible, so F7 must be a white cell.",
      set: [[59,2]] },
    // 32
    { hint: "Column 6 can only sum to 23 if these cells are shaded.",
      set: [[41,1]] },
    // 33
    { hint: "Row 5 can only sum to 31 if these cells stay white.",
      set: [[36,2]] },
    // 34
    { hint: "Column 1 can only sum to 24 if these cells are shaded.",
      set: [[18,1],[72,1]] },
    // 35
    { hint: "Row 3 can only sum to 26 if these cells stay white.",
      set: [[21,2]] },
    // 36
    { hint: "Row 3 can only sum to 26 if these cells are shaded.",
      set: [[19,1]] },
    // 37
    { hint: "Row 3 can only sum to 26 if these cells stay white.",
      set: [[24,2]] },
    // 38
    { hint: "Column 2 can only sum to 28 if these cells stay white.",
      set: [[73,2]] },
    // 39
    { hint: "Row 9 can only sum to 18 if these cells are shaded.",
      set: [[79,1]] },
    // 40
    { hint: "Row 9 can only sum to 18 if these cells stay white.",
      set: [[75,2]] },
    // 41
    { hint: "Column 4 can only sum to 19 if these cells are shaded.",
      set: [[30,1]] },
    // 42
    { hint: "Row 4 can only sum to 21 if these cells stay white.",
      set: [[33,2]] },
    // 43
    { hint: "Column 6 can only sum to 23 if these cells stay white.",
      set: [[14,2],[32,2]] },
    // 44
    { hint: "Row 4 can only sum to 21 if these cells are shaded.",
      set: [[34,1]] },
    // 45
    { hint: "Row 4 can only sum to 21 if these cells stay white.",
      set: [[27,2],[28,2]] },
    // 46
    { hint: "Column 2 can only sum to 28 if these cells are shaded.",
      set: [[37,1]] },
    // 47
    { hint: "Column 6 can only sum to 23 if these cells are shaded.",
      set: [[50,1]] },
    // 48
    { hint: "Row 6 can only sum to 47 if these cells stay white.",
      set: [[48,2]] },
    // 49
    { hint: "Column 7 can only sum to 32 if these cells are shaded.",
      set: [[60,1]] },
    // 50
    { hint: "Row 7 can only sum to 28 if these cells stay white.",
      set: [[61,2]] },
    // 51
    { hint: "Row 7 can only sum to 28 if these cells are shaded.",
      set: [[57,1]] },
    // 52
    { hint: "Row 7 can only sum to 28 if these cells stay white.",
      set: [[54,2]] },
    // 53
    { hint: "Column 4 can only sum to 19 if these cells stay white.",
      set: [[12,2]] },
    // 54
    { hint: "Row 2 can only sum to 27 if these cells are shaded.",
      set: [[9,1],[15,1]] },
    // 55
    { hint: "Column 1 can only sum to 24 if these cells stay white.",
      set: [[63,2]] },
    // 56
    { hint: "Column 7 can only sum to 32 if these cells stay white.",
      set: [[69,2]] },
    // 57
    { hint: "Row 8 can only sum to 31 if these cells are shaded.",
      set: [[66,1],[70,1]] },
    // 58
    { hint: "Column 4 can only sum to 19 if these cells stay white.",
      set: [[39,2]] },
    // 59
    { hint: "Row 5 can only sum to 31 if these cells are shaded.",
      set: [[42,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

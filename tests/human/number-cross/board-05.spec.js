// Number Cross, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo5LCJnIjoiNDIxNjU2ODU2ODEzODkxODMzNzY5Mzg4NjkxODUxOTc2NTIzNzY4NDY3MTkxMjU4OTU2NDY2NjM1NTQ4ODMyOTYzOTUxMTYyNDE3NjM1NjQ4IiwiciI6IjE4LDM5LDQ0LDM4LDQ5LDE3LDM1LDI2LDM1IiwiYyI6IjI5LDEzLDMzLDU5LDQyLDI4LDM1LDMwLDMyIn19',
  steps: [
    // 1
    { hint: "Row 2 can only sum to 39 if these cells stay white.",
      set: [[9,2],[12,2],[13,2],[15,2]] },
    // 2
    { hint: "Row 4 can only sum to 38 if these cells stay white.",
      set: [[30,2]] },
    // 3
    { hint: "Row 5 can only sum to 49 if these cells stay white.",
      set: [[36,2],[37,2],[38,2],[39,2],[40,2],[41,2],[42,2],[43,2],[44,2]] },
    // 4
    { hint: "Column 4 can only sum to 59 if these cells stay white.",
      set: [[3,2],[21,2],[48,2],[57,2],[66,2],[75,2]] },
    // 5
    { hint: "Column 9 can only sum to 32 if these cells stay white.",
      set: [[8,2],[17,2],[26,2],[35,2],[53,2],[62,2],[71,2],[80,2]] },
    // 6
    { hint: "Row 1 can only sum to 18 if these cells are shaded.",
      set: [[6,1]] },
    // 7
    { hint: "Row 6 can only sum to 17 if these cells are shaded.",
      set: [[46,1],[47,1],[49,1],[50,1],[51,1],[52,1]] },
    // 8
    { hint: "Row 6 can only sum to 17 if these cells stay white.",
      set: [[45,2]] },
    // 9
    { hint: "Column 3 can only sum to 33 if these cells stay white.",
      set: [[20,2],[56,2],[74,2]] },
    // 10
    { hint: "Column 5 can only sum to 42 if these cells stay white.",
      set: [[22,2],[31,2]] },
    // 11
    { hint: "Column 7 can only sum to 35 if these cells stay white.",
      set: [[24,2],[33,2],[60,2],[69,2],[78,2]] },
    // 12
    { hint: "Suppose B2 is a white cell.\nThen C2 and H2 are shaded cells, since row 2 can only sum to 39 if these cells are shaded.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2 and I2: Row 2 can only sum to 39 if these cells are shaded. So B2 is a shaded cell.",
      set: [[10,1]] },
    // 13
    { hint: "Suppose F2 is a white cell.\nThen C2 and H2 are shaded cells, since row 2 can only sum to 39 if these cells are shaded.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2 and I2: Row 2 can only sum to 39 if these cells are shaded. So F2 is a shaded cell.",
      set: [[14,1]] },
    // 14
    { hint: "Suppose F3 is a shaded cell.\nThen A3, B3 and H3 are white cells, since row 3 can only sum to 44 if these cells stay white.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3, H3 and I3: Row 3 can only sum to 44 if these cells are shaded. So F3 is a white cell.",
      set: [[23,2]] },
    // 15
    { hint: "Suppose A3 is a white cell.\nThen B3 and H3 are shaded cells, since row 3 can only sum to 44 if these cells are shaded.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3, H3 and I3: Row 3 can only sum to 44 if these cells are shaded. So A3 is a shaded cell.",
      set: [[18,1]] },
    // 16
    { hint: "Row 3 can only sum to 44 if these cells stay white.",
      set: [[25,2]] },
    // 17
    { hint: "Row 3 can only sum to 44 if these cells are shaded.",
      set: [[19,1]] },
    // 18
    { hint: "Suppose B7 is a white cell.\nThen B4 and B8 are shaded cells, since column 2 can only sum to 13 if these cells are shaded.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8 and B9: Column 2 can only sum to 13 if these cells are shaded. So B7 is a shaded cell.",
      set: [[55,1]] },
    // 19
    { hint: "Row 7 can only sum to 35 if these cells stay white.",
      set: [[59,2]] },
    // 20
    { hint: "Column 6 can only sum to 28 if these cells are shaded.",
      set: [[5,1],[32,1]] },
    // 21
    { hint: "Row 4 can only sum to 38 if these cells stay white.",
      set: [[27,2],[28,2]] },
    // 22
    { hint: "Row 4 can only sum to 38 if these cells are shaded.",
      set: [[34,1]] },
    // 23
    { hint: "Row 4 can only sum to 38 if these cells stay white.",
      set: [[29,2]] },
    // 24
    { hint: "Column 1 can only sum to 29 if these cells are shaded.",
      set: [[54,1],[63,1]] },
    // 25
    { hint: "Row 7 can only sum to 35 if these cells stay white.",
      set: [[58,2],[61,2]] },
    // 26
    { hint: "Column 2 can only sum to 13 if these cells are shaded.",
      set: [[64,1]] },
    // 27
    { hint: "Row 8 can only sum to 26 if these cells stay white.",
      set: [[65,2],[67,2],[70,2]] },
    // 28
    { hint: "Row 8 can only sum to 26 if these cells are shaded.",
      set: [[68,1]] },
    // 29
    { hint: "Column 2 can only sum to 13 if these cells stay white.",
      set: [[1,2]] },
    // 30
    { hint: "Row 1 can only sum to 18 if these cells are shaded.",
      set: [[4,1],[7,1]] },
    // 31
    { hint: "Row 1 can only sum to 18 if these cells stay white.",
      set: [[0,2]] },
    // 32
    { hint: "Row 1 can only sum to 18 if these cells are shaded.",
      set: [[2,1]] },
    // 33
    { hint: "Column 1 can only sum to 29 if these cells are shaded.",
      set: [[72,1]] },
    // 34
    { hint: "Column 2 can only sum to 13 if these cells are shaded.",
      set: [[73,1]] },
    // 35
    { hint: "Row 9 can only sum to 35 if these cells stay white.",
      set: [[77,2]] },
    // 36
    { hint: "Row 9 can only sum to 35 if these cells are shaded.",
      set: [[79,1]] },
    // 37
    { hint: "Row 9 can only sum to 35 if these cells stay white.",
      set: [[76,2]] },
    // 38
    { hint: "Column 3 can only sum to 33 if these cells are shaded.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

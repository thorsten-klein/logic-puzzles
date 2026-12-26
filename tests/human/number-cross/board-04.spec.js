// Number Cross, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-cross', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNyb3NzIiwiZCI6eyJuIjo4LCJnIjoiMTY3NDcxNjcyODc3NDg3MjY4MTg4NDg0MTcyMjk2NjU5OTczNjg1OTY4OTUyMzU3MjQ2ODgyNTcyMTUyMTU1NiIsInIiOiIyNSwzOSwxMywzMCw0OSwzNiwyMywyMCIsImMiOiIxNywzOSwyOCwzMSwyMywzNywzNiwyNCJ9fQ',
  steps: [
    // 1
    { hint: "Row 2 can only sum to 39 if these cells stay white.",
      set: [[9,2],[10,2],[11,2],[13,2],[14,2]] },
    // 2
    { hint: "Row 2 can only sum to 39 if these cells are shaded.",
      set: [[12,1]] },
    // 3
    { hint: "Row 4 can only sum to 30 if these cells stay white.",
      set: [[28,2]] },
    // 4
    { hint: "Row 5 can only sum to 49 if these cells stay white.",
      set: [[32,2],[33,2],[37,2],[39,2]] },
    // 5
    { hint: "Column 6 can only sum to 37 if these cells stay white.",
      set: [[5,2],[21,2],[29,2],[45,2],[53,2],[61,2]] },
    // 6
    { hint: "Suppose B1 is a shaded cell.\nThen B3, B4 and B6 are white cells, since column 2 can only sum to 39 if these cells stay white.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7 and B8: Column 2 can only sum to 39 if these cells are shaded. So B1 is a white cell.",
      set: [[1,2]] },
    // 7
    { hint: "Suppose A3 is a white cell.\nThen B3, D3, E3, G3 and H3 are shaded cells, since row 3 can only sum to 13 if these cells are shaded.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3 and H3: Row 3 can only sum to 13 if these cells are shaded. So A3 is a shaded cell.",
      set: [[16,1]] },
    // 8
    { hint: "Suppose G3 is a shaded cell.\nThen G1, G4, G5, G6, G7 and G8 are white cells, since column 7 can only sum to 36 if these cells stay white.\nNow a rule is broken at G1, G2, G3, G4, G5, G6, G7 and G8: Column 7 can only sum to 36 if these cells are shaded. So G3 is a white cell.",
      set: [[22,2]] },
    // 9
    { hint: "Row 3 can only sum to 13 if these cells are shaded.",
      set: [[17,1],[19,1],[20,1],[23,1]] },
    // 10
    { hint: "Row 3 can only sum to 13 if these cells stay white.",
      set: [[18,2]] },
    // 11
    { hint: "Column 2 can only sum to 39 if these cells stay white.",
      set: [[25,2],[41,2]] },
    // 12
    { hint: "Column 2 can only sum to 39 if these cells are shaded.",
      set: [[49,1]] },
    // 13
    { hint: "Column 2 can only sum to 39 if these cells stay white.",
      set: [[57,2]] },
    // 14
    { hint: "Column 4 can only sum to 31 if these cells stay white.",
      set: [[3,2],[27,2],[35,2],[43,2],[51,2],[59,2]] },
    // 15
    { hint: "Suppose C4 is a white cell.\nThen G4 and H4 are shaded cells, since row 4 can only sum to 30 if these cells are shaded.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4 and H4: Row 4 can only sum to 30 if these cells are shaded. So C4 is a shaded cell.",
      set: [[26,1]] },
    // 16
    { hint: "Suppose C5 is a white cell.\nThen E5 and G5 are shaded cells, since row 5 can only sum to 49 if these cells are shaded.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5 and H5: Row 5 can only sum to 49 if these cells are shaded. So C5 is a shaded cell.",
      set: [[34,1]] },
    // 17
    { hint: "Row 5 can only sum to 49 if these cells stay white.",
      set: [[36,2],[38,2]] },
    // 18
    { hint: "Column 3 can only sum to 28 if these cells stay white.",
      set: [[42,2]] },
    // 19
    { hint: "Suppose C1 is a white cell.\nThen C7 and C8 are shaded cells, since column 3 can only sum to 28 if these cells are shaded.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7 and C8: Column 3 can only sum to 28 if these cells are shaded. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 20
    { hint: "Column 3 can only sum to 28 if these cells stay white.",
      set: [[50,2],[58,2]] },
    // 21
    { hint: "Row 7 can only sum to 23 if these cells are shaded.",
      set: [[52,1]] },
    // 22
    { hint: "Column 5 can only sum to 23 if these cells stay white.",
      set: [[4,2]] },
    // 23
    { hint: "Column 5 can only sum to 23 if these cells are shaded.",
      set: [[44,1]] },
    // 24
    { hint: "Column 5 can only sum to 23 if these cells stay white.",
      set: [[60,2]] },
    // 25
    { hint: "Suppose A6 is a shaded cell.\nThen G6 and H6 are white cells, since row 6 can only sum to 36 if these cells stay white.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6 and H6: Row 6 can only sum to 36 if these cells are shaded. So A6 is a white cell.",
      set: [[40,2]] },
    // 26
    { hint: "Row 6 can only sum to 36 if these cells are shaded.",
      set: [[47,1]] },
    // 27
    { hint: "Row 6 can only sum to 36 if these cells stay white.",
      set: [[46,2]] },
    // 28
    { hint: "Suppose A8 is a white cell.\nThen G8 and H8 are shaded cells, since row 8 can only sum to 20 if these cells are shaded.\nNow a rule is broken at A8, B8, C8, D8, E8, F8, G8 and H8: Row 8 can only sum to 20 if these cells are shaded. So A8 is a shaded cell.",
      set: [[56,1]] },
    // 29
    { hint: "Row 8 can only sum to 20 if these cells stay white.",
      set: [[63,2]] },
    // 30
    { hint: "Row 8 can only sum to 20 if these cells are shaded.",
      set: [[62,1]] },
    // 31
    { hint: "Suppose H4 is a white cell.\nThen H1 and H7 are shaded cells, since column 8 can only sum to 24 if these cells are shaded.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7 and H8: Column 8 can only sum to 24 if these cells are shaded. So H4 is a shaded cell.",
      set: [[31,1]] },
    // 32
    { hint: "Row 4 can only sum to 30 if these cells stay white.",
      set: [[30,2]] },
    // 33
    { hint: "Row 4 can only sum to 30 if these cells are shaded.",
      set: [[24,1]] },
    // 34
    { hint: "Column 7 can only sum to 36 if these cells are shaded.",
      set: [[6,1]] },
    // 35
    { hint: "Row 1 can only sum to 25 if these cells stay white.",
      set: [[7,2]] },
    // 36
    { hint: "Row 1 can only sum to 25 if these cells are shaded.",
      set: [[0,1]] },
    // 37
    { hint: "Column 7 can only sum to 36 if these cells stay white.",
      set: [[54,2]] },
    // 38
    { hint: "Row 7 can only sum to 23 if these cells are shaded.",
      set: [[55,1]] },
    // 39
    { hint: "Row 7 can only sum to 23 if these cells stay white.",
      set: [[48,2]] },
    // 40
    { hint: "Column 1 can only sum to 17 if these cells are shaded.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

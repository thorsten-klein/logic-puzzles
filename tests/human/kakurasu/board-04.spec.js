// Kakurasu, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kakurasu', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia2FrdXJhc3UiLCJkIjp7Im4iOjgsInIiOiI3LDksMTgsNywxOSwyMCwxNSwxNCIsImMiOiIxMSwxMiw3LDE4LDksOCwxMCwzMSJ9fQ',
  steps: [
    // 1
    { hint: "Shading the marked cells would push row 1 past 7.",
      set: [[7,2]] },
    // 2
    { hint: "Shading the marked cells would push row 4 past 7.",
      set: [[31,2]] },
    // 3
    { hint: "Shading the marked cells would push column 3 past 7.",
      set: [[58,2]] },
    // 4
    { hint: "Column 8 can only reach 31 with the marked cells shaded.",
      set: [[15,1],[23,1],[39,1],[47,1],[55,1],[63,1]] },
    // 5
    { hint: "Shading the marked cells would push row 2 past 9.",
      set: [[9,2],[10,2],[11,2],[12,2],[13,2],[14,2]] },
    // 6
    { hint: "Row 2 can only reach 9 with the marked cells shaded.",
      set: [[8,1]] },
    // 7
    { hint: "Shading the marked cells would push row 8 past 14.",
      set: [[62,2]] },
    // 8
    { hint: "Suppose C5 is a shaded cell.\nThen C3, C4, C6 and C7 are empty cells, since shading the marked cells would push column 3 past 7.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7 and C8: Shading the marked cells would push column 3 past 7.\nThat is not possible, so C5 must be an empty cell.",
      set: [[34,2]] },
    // 9
    { hint: "Suppose F6 is a shaded cell.\nThen G6 is an empty cell, since shading the marked cells would push row 6 past 20.\nThen F3, F4, F5, F7 and F8 are empty cells, since shading the marked cells would push column 6 past 8.\nNow a rule is broken at F1, F2, F3, F4, F5, F6, F7 and F8: Shading the marked cells would push column 6 past 8.\nThat is not possible, so F6 must be an empty cell.",
      set: [[45,2]] },
    // 10
    { hint: "Suppose A7 is a shaded cell.\nThen G7 is an empty cell, since shading the marked cells would push row 7 past 15.\nThen A3, A4, A5, A6 and A8 are empty cells, since shading the marked cells would push column 1 past 11.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7 and A8: Shading the marked cells would push column 1 past 11.\nThat is not possible, so A7 must be an empty cell.",
      set: [[48,2]] },
    // 11
    { hint: "Suppose F7 is a shaded cell.\nThen B7, C7, D7, E7 and G7 are empty cells, since shading the marked cells would push row 7 past 15.\nThen F3, F4, F5 and F8 are empty cells, since shading the marked cells would push column 6 past 8.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7 and H7: Shading the marked cells would push row 7 past 15.\nThat is not possible, so F7 must be an empty cell.",
      set: [[53,2]] },
    // 12
    { hint: "Suppose E7 is a shaded cell.\nThen C7, D7 and G7 are empty cells, since shading the marked cells would push row 7 past 15.\nThen E3, E4, E5, E6 and E8 are empty cells, since shading the marked cells would push column 5 past 9.\nThen G6 is a shaded cell, since row 6 can only reach 20 with the marked cells shaded.\nThen B7 is a shaded cell, since row 7 can only reach 15 with the marked cells shaded.\nThen B6 and B8 are empty cells, since shading the marked cells would push column 2 past 12.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7 and E8: Shading the marked cells would push column 5 past 9.\nThat is not possible, so E7 must be an empty cell.",
      set: [[52,2]] },
    // 13
    { hint: "Suppose B7 is a shaded cell.\nThen G7 is an empty cell, since shading the marked cells would push row 7 past 15.\nThen B6 and B8 are empty cells, since shading the marked cells would push column 2 past 12.\nThen C7 and D7 are shaded cells, since row 7 can only reach 15 with the marked cells shaded.\nThen C1, C3, C4 and C6 are empty cells, since shading the marked cells would push column 3 past 7.\nThen G6 is a shaded cell, since row 6 can only reach 20 with the marked cells shaded.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7 and H7: Shading the marked cells would push row 7 past 15.\nThat is not possible, so B7 must be an empty cell.",
      set: [[49,2]] },
    // 14
    { hint: "Suppose C7 is an empty cell.\nThen G7 is a shaded cell, since row 7 can only reach 15 with the marked cells shaded.\nThen G4, G5 and G6 are empty cells, since shading the marked cells would push column 7 past 10.\nThen D6 and E6 are shaded cells, since row 6 can only reach 20 with the marked cells shaded.\nThen D7 is an empty cell, since shading the marked cells would push row 7 past 15.\nThen E4, E5 and E8 are empty cells, since shading the marked cells would push column 5 past 9.\nThen G3 is a shaded cell, since column 7 can only reach 10 with the marked cells shaded.\nThen D3, E3 and F3 are empty cells, since shading the marked cells would push row 3 past 18.\nThen D5 and F5 are shaded cells, since row 5 can only reach 19 with the marked cells shaded.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7 and D8: Shading the marked cells would push column 4 past 18.\nThat is not possible, so C7 must be a shaded cell.",
      set: [[50,1]] },
    // 15
    { hint: "Shading the marked cells would push row 7 past 15.",
      set: [[54,2]] },
    // 16
    { hint: "Row 7 can only reach 15 with the marked cells shaded.",
      set: [[51,1]] },
    // 17
    { hint: "Shading the marked cells would push column 3 past 7.",
      set: [[2,2],[18,2],[26,2],[42,2]] },
    // 18
    { hint: "Suppose B8 is a shaded cell.\nThen E8 and F8 are empty cells, since shading the marked cells would push row 8 past 14.\nThen B5 and B6 are empty cells, since shading the marked cells would push column 2 past 12.\nThen G6 is a shaded cell, since row 6 can only reach 20 with the marked cells shaded.\nThen D8 is a shaded cell, since row 8 can only reach 14 with the marked cells shaded.\nThen D4, D5 and D6 are empty cells, since shading the marked cells would push column 4 past 18.\nThen G5 is an empty cell, since shading the marked cells would push column 7 past 10.\nThen E5 and F5 are shaded cells, since row 5 can only reach 19 with the marked cells shaded.\nThen E6 is a shaded cell, since row 6 can only reach 20 with the marked cells shaded.\nThen A8 is an empty cell, since shading the marked cells would push row 8 past 14.\nThen D3 is a shaded cell, since column 4 can only reach 18 with the marked cells shaded.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7 and E8: Shading the marked cells would push column 5 past 9.\nThat is not possible, so B8 must be an empty cell.",
      set: [[57,2]] },
    // 19
    { hint: "Suppose B5 is an empty cell.\nThen B3, B4 and B6 are shaded cells, since column 2 can only reach 12 with the marked cells shaded.\nThen F4 and G4 are empty cells, since shading the marked cells would push row 4 past 7.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7 and B8: Shading the marked cells would push column 2 past 12.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[33,1]] },
    // 20
    { hint: "Suppose G5 is a shaded cell.\nThen D5, E5 and F5 are empty cells, since shading the marked cells would push row 5 past 19.\nThen G6 is an empty cell, since shading the marked cells would push column 7 past 10.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5 and H5: Shading the marked cells would push row 5 past 19.\nThat is not possible, so G5 must be an empty cell.",
      set: [[38,2]] },
    // 21
    { hint: "Column 7 can only reach 10 with the marked cells shaded.",
      set: [[46,1]] },
    // 22
    { hint: "Suppose B3 is an empty cell.\nThen B6 is a shaded cell, since column 2 can only reach 12 with the marked cells shaded.\nThen D6 and E6 are empty cells, since shading the marked cells would push row 6 past 20.\nThen B4 is an empty cell, since shading the marked cells would push column 2 past 12.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6 and H6: Shading the marked cells would push row 6 past 20.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[17,1]] },
    // 23
    { hint: "Shading the marked cells would push column 2 past 12.",
      set: [[41,2]] },
    // 24
    { hint: "Column 2 can only reach 12 with the marked cells shaded.",
      set: [[25,1]] },
    // 25
    { hint: "Shading the marked cells would push row 4 past 7.",
      set: [[29,2],[30,2]] },
    // 26
    { hint: "Shading the marked cells would push column 2 past 12.",
      set: [[1,2]] },
    // 27
    { hint: "Column 7 can only reach 10 with the marked cells shaded.",
      set: [[6,1],[22,1]] },
    // 28
    { hint: "Shading the marked cells would push row 1 past 7.",
      set: [[0,2],[3,2],[4,2],[5,2]] },
    // 29
    { hint: "Shading the marked cells would push row 3 past 18.",
      set: [[19,2],[20,2],[21,2]] },
    // 30
    { hint: "Row 3 can only reach 18 with the marked cells shaded.",
      set: [[16,1]] },
    // 31
    { hint: "Shading the marked cells would push column 1 past 11.",
      set: [[56,2]] },
    // 32
    { hint: "Column 6 can only reach 8 with the marked cells shaded.",
      set: [[61,1]] },
    // 33
    { hint: "Shading the marked cells would push row 8 past 14.",
      set: [[59,2],[60,2]] },
    // 34
    { hint: "Column 4 can only reach 18 with the marked cells shaded.",
      set: [[35,1],[43,1]] },
    // 35
    { hint: "Shading the marked cells would push row 5 past 19.",
      set: [[37,2]] },
    // 36
    { hint: "Row 5 can only reach 19 with the marked cells shaded.",
      set: [[36,1]] },
    // 37
    { hint: "Shading the marked cells would push row 5 past 19.",
      set: [[32,2]] },
    // 38
    { hint: "Shading the marked cells would push row 6 past 20.",
      set: [[44,2]] },
    // 39
    { hint: "Row 6 can only reach 20 with the marked cells shaded.",
      set: [[40,1]] },
    // 40
    { hint: "Shading the marked cells would push column 1 past 11.",
      set: [[24,2]] },
    // 41
    { hint: "Row 4 can only reach 7 with the marked cells shaded.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

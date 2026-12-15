// Clouds, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('clouds', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiY2xvdWRzIiwiZCI6eyJuIjoxMCwiciI6IjQsNCw3LDcsMCwzLDcsNyw0LDAiLCJjIjoiMyw1LDUsNSwwLDQsNyw3LDcsMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 5 has no cloud cells. All its cells are sky.",
      set: [[40,2],[41,2],[42,2],[43,2],[44,2],[45,2],[46,2],[47,2],[48,2],[49,2]] },
    // 2
    { hint: "Row 10 has no cloud cells. All its cells are sky.",
      set: [[90,2],[91,2],[92,2],[93,2],[94,2],[95,2],[96,2],[97,2],[98,2],[99,2]] },
    // 3
    { hint: "Column 5 has no cloud cells. All its cells are sky.",
      set: [[4,2],[14,2],[24,2],[34,2],[54,2],[64,2],[74,2],[84,2]] },
    // 4
    { hint: "Column 10 has no cloud cells. All its cells are sky.",
      set: [[9,2],[19,2],[29,2],[39,2],[59,2],[69,2],[79,2],[89,2]] },
    // 5
    { hint: "Suppose G2 is a sky cell.\nThen G1, G3, G4, G6, G7, G8 and G9 are cloud cells, since column 7 needs 7 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so G2 must be a cloud cell.",
      set: [[16,1]] },
    // 6
    { hint: "Suppose H2 is a sky cell.\nThen H1, H3, H4, H6, H7, H8 and H9 are cloud cells, since column 8 needs 7 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so H2 must be a cloud cell.",
      set: [[17,1]] },
    // 7
    { hint: "Suppose I2 is a sky cell.\nThen I1, I3, I4, I6, I7, I8 and I9 are cloud cells, since column 9 needs 7 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so I2 must be a cloud cell.",
      set: [[18,1]] },
    // 8
    { hint: "Suppose A2 is a cloud cell.\nThen B2, C2, D2 and F2 are sky cells, since row 2 already has its 4 cloud cells. The rest is sky.\nNow a rule is broken.\nThat is not possible, so A2 must be a sky cell.",
      set: [[10,2]] },
    // 9
    { hint: "Suppose A1 is a cloud cell.\nThen B1 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nThen B2 is a sky cell, since clouds are rectangles. This cell would make an L shape, so it is sky.\nNow a rule is broken.\nThat is not possible, so A1 must be a sky cell.",
      set: [[0,2]] },
    // 10
    { hint: "Suppose B2 is a cloud cell.\nThen C2, D2 and F2 are sky cells, since row 2 already has its 4 cloud cells. The rest is sky.\nNow a rule is broken.\nThat is not possible, so B2 must be a sky cell.",
      set: [[11,2]] },
    // 11
    { hint: "Suppose B1 is a cloud cell.\nThen C1 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nThen C2 is a sky cell, since clouds are rectangles. This cell would make an L shape, so it is sky.\nNow a rule is broken.\nThat is not possible, so B1 must be a sky cell.",
      set: [[1,2]] },
    // 12
    { hint: "Suppose C2 is a cloud cell.\nThen D2 and F2 are sky cells, since row 2 already has its 4 cloud cells. The rest is sky.\nNow a rule is broken.\nThat is not possible, so C2 must be a sky cell.",
      set: [[12,2]] },
    // 13
    { hint: "Suppose D2 is a cloud cell.\nThen F2 is a sky cell, since row 2 already has its 4 cloud cells. The rest is sky.\nNow a rule is broken.\nThat is not possible, so D2 must be a sky cell.",
      set: [[13,2]] },
    // 14
    { hint: "Row 2 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[15,1]] },
    // 15
    { hint: "Suppose C1 is a cloud cell.\nThen D1 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken.\nThat is not possible, so C1 must be a sky cell.",
      set: [[2,2]] },
    // 16
    { hint: "Suppose D1 is a cloud cell.\nNow a rule is broken.\nThat is not possible, so D1 must be a sky cell.",
      set: [[3,2]] },
    // 17
    { hint: "Row 1 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[5,1],[6,1],[7,1],[8,1]] },
    // 18
    { hint: "Suppose F3 is a sky cell.\nThen A3, B3, C3, D3, G3, H3 and I3 are cloud cells, since row 3 needs 7 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so F3 must be a cloud cell.",
      set: [[25,1]] },
    // 19
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[26,1]] },
    // 20
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[27,1]] },
    // 21
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[28,1]] },
    // 22
    { hint: "Suppose F4 is a sky cell.\nThen A4, B4, C4, D4, G4, H4 and I4 are cloud cells, since row 4 needs 7 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so F4 must be a cloud cell.",
      set: [[35,1]] },
    // 23
    { hint: "Column 6 already has its 4 cloud cells. The rest is sky.",
      set: [[55,2],[65,2],[75,2],[85,2]] },
    // 24
    { hint: "Row 7 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[60,1],[61,1],[62,1],[63,1],[66,1],[67,1],[68,1]] },
    // 25
    { hint: "Row 8 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[70,1],[71,1],[72,1],[73,1],[76,1],[77,1],[78,1]] },
    // 26
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[36,1]] },
    // 27
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[37,1]] },
    // 28
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[38,1]] },
    // 29
    { hint: "Suppose A3 is a cloud cell.\nThen A4, A6 and A9 are sky cells, since column 1 already has its 3 cloud cells. The rest is sky.\nThen B4, C4 and D4 are cloud cells, since row 4 needs 7 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so A3 must be a sky cell.",
      set: [[20,2]] },
    // 30
    { hint: "Row 3 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[21,1],[22,1],[23,1]] },
    // 31
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[31,1]] },
    // 32
    { hint: "Clouds are rectangles. This cell would make an L shape, so it is sky.",
      set: [[30,2]] },
    // 33
    { hint: "Row 4 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[32,1],[33,1]] },
    // 34
    { hint: "Suppose A6 is a cloud cell.\nThen A9 is a sky cell, since column 1 already has its 3 cloud cells. The rest is sky.\nThen B6 is a cloud cell, since clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.\nThen B9 is a sky cell, since column 2 already has its 5 cloud cells. The rest is sky.\nThen C6 is a cloud cell, since clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.\nThen D6, G6, H6 and I6 are sky cells, since row 6 already has its 3 cloud cells. The rest is sky.\nThen C9 is a sky cell, since column 3 already has its 5 cloud cells. The rest is sky.\nThen D9 is a cloud cell, since column 4 needs 5 cloud cells. The open cells must all be cloud.\nThen G9 is a cloud cell, since column 7 needs 7 cloud cells. The open cells must all be cloud.\nThen H9 is a cloud cell, since column 8 needs 7 cloud cells. The open cells must all be cloud.\nThen I9 is a cloud cell, since column 9 needs 7 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so A6 must be a sky cell.",
      set: [[50,2]] },
    // 35
    { hint: "Column 1 needs 3 cloud cells. The open cells must all be cloud.",
      set: [[80,1]] },
    // 36
    { hint: "Clouds are rectangles. This cell would make an L shape, so it is sky.",
      set: [[51,2]] },
    // 37
    { hint: "Column 2 needs 5 cloud cells. The open cells must all be cloud.",
      set: [[81,1]] },
    // 38
    { hint: "Clouds are rectangles. This cell would make an L shape, so it is sky.",
      set: [[52,2]] },
    // 39
    { hint: "Column 3 needs 5 cloud cells. The open cells must all be cloud.",
      set: [[82,1]] },
    // 40
    { hint: "Clouds are rectangles. This cell would make an L shape, so it is sky.",
      set: [[53,2]] },
    // 41
    { hint: "Row 6 needs 3 cloud cells. The open cells must all be cloud.",
      set: [[56,1],[57,1],[58,1]] },
    // 42
    { hint: "Column 4 needs 5 cloud cells. The open cells must all be cloud.",
      set: [[83,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

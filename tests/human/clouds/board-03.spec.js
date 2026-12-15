// Clouds, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('clouds', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2xvdWRzIiwiZCI6eyJuIjo4LCJyIjoiNCw0LDQsNiwyLDAsNiw2IiwiYyI6IjIsNCw0LDAsNiw2LDYsNCJ9fQ',
  steps: [
    // 1
    { hint: "Row 6 has no cloud cells. All its cells are sky.",
      set: [[40,2],[41,2],[42,2],[43,2],[44,2],[45,2],[46,2],[47,2]] },
    // 2
    { hint: "Column 4 has no cloud cells. All its cells are sky.",
      set: [[3,2],[11,2],[19,2],[27,2],[35,2],[51,2],[59,2]] },
    // 3
    { hint: "Suppose F2 is a sky cell.\nThen F1, F3, F4, F5, F7 and F8 are cloud cells, since column 6 needs 6 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so F2 must be a cloud cell.",
      set: [[13,1]] },
    // 4
    { hint: "Suppose E2 is a sky cell.\nThen E1, E3, E4, E5, E7 and E8 are cloud cells, since column 5 needs 6 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so E2 must be a cloud cell.",
      set: [[12,1]] },
    // 5
    { hint: "Suppose G2 is a sky cell.\nThen G1, G3, G4, G5, G7 and G8 are cloud cells, since column 7 needs 6 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so G2 must be a cloud cell.",
      set: [[14,1]] },
    // 6
    { hint: "Suppose A2 is a cloud cell.\nThen B2, C2 and H2 are sky cells, since row 2 already has its 4 cloud cells. The rest is sky.\nNow a rule is broken.\nThat is not possible, so A2 must be a sky cell.",
      set: [[8,2]] },
    // 7
    { hint: "Suppose A1 is a cloud cell.\nThen B1 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nThen B2 is a sky cell, since clouds are rectangles. This cell would make an L shape, so it is sky.\nNow a rule is broken.\nThat is not possible, so A1 must be a sky cell.",
      set: [[0,2]] },
    // 8
    { hint: "Suppose B2 is a cloud cell.\nThen C2 and H2 are sky cells, since row 2 already has its 4 cloud cells. The rest is sky.\nNow a rule is broken.\nThat is not possible, so B2 must be a sky cell.",
      set: [[9,2]] },
    // 9
    { hint: "Suppose C2 is a cloud cell.\nThen H2 is a sky cell, since row 2 already has its 4 cloud cells. The rest is sky.\nNow a rule is broken.\nThat is not possible, so C2 must be a sky cell.",
      set: [[10,2]] },
    // 10
    { hint: "Row 2 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[15,1]] },
    // 11
    { hint: "Suppose B1 is a cloud cell.\nThen C1 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken.\nThat is not possible, so B1 must be a sky cell.",
      set: [[1,2]] },
    // 12
    { hint: "Suppose C1 is a cloud cell.\nNow a rule is broken.\nThat is not possible, so C1 must be a sky cell.",
      set: [[2,2]] },
    // 13
    { hint: "Row 1 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[4,1],[5,1],[6,1],[7,1]] },
    // 14
    { hint: "Suppose B4 is a sky cell.\nThen A4, C4, E4, F4, G4 and H4 are cloud cells, since row 4 needs 6 cloud cells. The open cells must all be cloud.\nThen B3, B5, B7 and B8 are cloud cells, since column 2 needs 4 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so B4 must be a cloud cell.",
      set: [[25,1]] },
    // 15
    { hint: "Suppose C4 is a sky cell.\nThen A4, E4, F4, G4 and H4 are cloud cells, since row 4 needs 6 cloud cells. The open cells must all be cloud.\nThen C3, C5, C7 and C8 are cloud cells, since column 3 needs 4 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so C4 must be a cloud cell.",
      set: [[26,1]] },
    // 16
    { hint: "Suppose E4 is a sky cell.\nThen A4, F4, G4 and H4 are cloud cells, since row 4 needs 6 cloud cells. The open cells must all be cloud.\nThen E3, E5, E7 and E8 are cloud cells, since column 5 needs 6 cloud cells. The open cells must all be cloud.\nThen F3, G3 and H3 are cloud cells, since clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.\nThen A3, B3 and C3 are sky cells, since row 3 already has its 4 cloud cells. The rest is sky.\nThen B5, B7 and B8 are cloud cells, since column 2 needs 4 cloud cells. The open cells must all be cloud.\nThen C5, C7 and C8 are cloud cells, since column 3 needs 4 cloud cells. The open cells must all be cloud.\nThen H5, H7 and H8 are sky cells, since column 8 already has its 4 cloud cells. The rest is sky.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5 and H5: Row 5 already has its 2 cloud cells. The rest is sky.\nThat is not possible, so E4 must be a cloud cell.",
      set: [[28,1]] },
    // 17
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[29,1]] },
    // 18
    { hint: "Suppose G4 is a sky cell.\nThen A4 and H4 are cloud cells, since row 4 needs 6 cloud cells. The open cells must all be cloud.\nThen G3, G5, G7 and G8 are cloud cells, since column 7 needs 6 cloud cells. The open cells must all be cloud.\nThen F3, E3 and H3 are cloud cells, since clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.\nThen A3, B3 and C3 are sky cells, since row 3 already has its 4 cloud cells. The rest is sky.\nThen B5, B7 and B8 are cloud cells, since column 2 needs 4 cloud cells. The open cells must all be cloud.\nThen C5, C7 and C8 are cloud cells, since column 3 needs 4 cloud cells. The open cells must all be cloud.\nThen H5, H7 and H8 are sky cells, since column 8 already has its 4 cloud cells. The rest is sky.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5 and H5: Row 5 already has its 2 cloud cells. The rest is sky.\nThat is not possible, so G4 must be a cloud cell.",
      set: [[30,1]] },
    // 19
    { hint: "Suppose E3 is a sky cell.\nThen E5, E7 and E8 are cloud cells, since column 5 needs 6 cloud cells. The open cells must all be cloud.\nThen F3 is a sky cell, since clouds are rectangles. This cell would make an L shape, so it is sky.\nThen F5, F7 and F8 are cloud cells, since column 6 needs 6 cloud cells. The open cells must all be cloud.\nThen A5, B5, C5, G5 and H5 are sky cells, since row 5 already has its 2 cloud cells. The rest is sky.\nThen B3, B7 and B8 are cloud cells, since column 2 needs 4 cloud cells. The open cells must all be cloud.\nThen C3, C7 and C8 are cloud cells, since column 3 needs 4 cloud cells. The open cells must all be cloud.\nThen G3, G7 and G8 are cloud cells, since column 7 needs 6 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so E3 must be a cloud cell.",
      set: [[20,1]] },
    // 20
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[21,1]] },
    // 21
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[22,1]] },
    // 22
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[23,1]] },
    // 23
    { hint: "Row 3 already has its 4 cloud cells. The rest is sky.",
      set: [[16,2],[17,2],[18,2]] },
    // 24
    { hint: "Column 2 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[33,1],[49,1],[57,1]] },
    // 25
    { hint: "Column 3 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[34,1],[50,1],[58,1]] },
    // 26
    { hint: "Row 5 already has its 2 cloud cells. The rest is sky.",
      set: [[32,2],[36,2],[37,2],[38,2],[39,2]] },
    // 27
    { hint: "Column 5 needs 6 cloud cells. The open cells must all be cloud.",
      set: [[52,1],[60,1]] },
    // 28
    { hint: "Column 6 needs 6 cloud cells. The open cells must all be cloud.",
      set: [[53,1],[61,1]] },
    // 29
    { hint: "Column 7 needs 6 cloud cells. The open cells must all be cloud.",
      set: [[54,1],[62,1]] },
    // 30
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[31,1]] },
    // 31
    { hint: "Row 4 already has its 6 cloud cells. The rest is sky.",
      set: [[24,2]] },
    // 32
    { hint: "Column 1 needs 2 cloud cells. The open cells must all be cloud.",
      set: [[48,1],[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

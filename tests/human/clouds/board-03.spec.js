// Clouds, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('clouds', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2xvdWRzIiwiZCI6eyJuIjo4LCJyIjoiMiw1LDUsMCw2LDYsNiwzIiwiYyI6IjUsNSw1LDAsMyw3LDQsNCJ9fQ',
  steps: [
    // 1
    { hint: "Row 4 has no cloud cells. All its cells are sky.",
      set: [[24,2],[25,2],[26,2],[27,2],[28,2],[29,2],[30,2],[31,2]] },
    // 2
    { hint: "Column 4 has no cloud cells. All its cells are sky.",
      set: [[3,2],[11,2],[19,2],[35,2],[43,2],[51,2],[59,2]] },
    // 3
    { hint: "Column 6 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[5,1],[13,1],[21,1],[37,1],[45,1],[53,1],[61,1]] },
    // 4
    { hint: "Suppose A1 is a cloud cell.\nThen B1 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at A1, B1 and F1: Row 1 already has its 2 cloud cells. The rest is sky. So A1 is a sky cell.",
      set: [[0,2]] },
    // 5
    { hint: "Suppose B1 is a cloud cell.\nThen C1 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at B1, C1 and F1: Row 1 already has its 2 cloud cells. The rest is sky. So B1 is a sky cell.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose C1 is a cloud cell.\nNow a cloud can not be two cells wide and high. So C1 is a sky cell.",
      set: [[2,2]] },
    // 7
    { hint: "Suppose H1 is a cloud cell.\nThen G1 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at F1, G1 and H1: Row 1 already has its 2 cloud cells. The rest is sky. So H1 is a sky cell.",
      set: [[7,2]] },
    // 8
    { hint: "Suppose B2 is a sky cell.\nThen B3, B5, B6, B7 and B8 are cloud cells, since column 2 needs 5 cloud cells. The open cells must all be cloud.\nNow a cloud can not be two cells wide and high. So B2 is a cloud cell.",
      set: [[9,1]] },
    // 9
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[17,1]] },
    // 10
    { hint: "Suppose A2 is a sky cell.\nThen A3, A5, A6, A7 and A8 are cloud cells, since column 1 needs 5 cloud cells. The open cells must all be cloud.\nNow the cloud cells in the 2×2 block at A2 can not be part of a rectangle. So A2 is a cloud cell.",
      set: [[8,1]] },
    // 11
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[16,1]] },
    // 12
    { hint: "Suppose C2 is a sky cell.\nThen C3, C5, C6, C7 and C8 are cloud cells, since column 3 needs 5 cloud cells. The open cells must all be cloud.\nNow the cloud cells in the 2×2 block at B2 can not be part of a rectangle. So C2 is a cloud cell.",
      set: [[10,1]] },
    // 13
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[18,1]] },
    // 14
    { hint: "Suppose H2 is a cloud cell.\nThen G2 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at A2, B2, C2, F2, G2 and H2: Row 2 already has its 5 cloud cells. The rest is sky. So H2 is a sky cell.",
      set: [[15,2]] },
    // 15
    { hint: "Suppose H3 is a cloud cell.\nThen G3 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at A3, B3, C3, F3, G3 and H3: Row 3 already has its 5 cloud cells. The rest is sky. So H3 is a sky cell.",
      set: [[23,2]] },
    // 16
    { hint: "Column 8 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[39,1],[47,1],[55,1],[63,1]] },
    // 17
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[38,1]] },
    // 18
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[46,1]] },
    // 19
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[54,1]] },
    // 20
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[62,1]] },
    // 21
    { hint: "Row 8 already has its 3 cloud cells. The rest is sky.",
      set: [[56,2],[57,2],[58,2],[60,2]] },
    // 22
    { hint: "Column 1 needs 5 cloud cells. The open cells must all be cloud.",
      set: [[32,1],[40,1],[48,1]] },
    // 23
    { hint: "Column 2 needs 5 cloud cells. The open cells must all be cloud.",
      set: [[33,1],[41,1],[49,1]] },
    // 24
    { hint: "Column 3 needs 5 cloud cells. The open cells must all be cloud.",
      set: [[34,1],[42,1],[50,1]] },
    // 25
    { hint: "Row 5 already has its 6 cloud cells. The rest is sky.",
      set: [[36,2]] },
    // 26
    { hint: "Row 6 already has its 6 cloud cells. The rest is sky.",
      set: [[44,2]] },
    // 27
    { hint: "Row 7 already has its 6 cloud cells. The rest is sky.",
      set: [[52,2]] },
    // 28
    { hint: "Column 5 needs 3 cloud cells. The open cells must all be cloud.",
      set: [[4,1],[12,1],[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

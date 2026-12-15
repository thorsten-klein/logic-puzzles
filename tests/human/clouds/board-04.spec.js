// Clouds, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('clouds', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY2xvdWRzIiwiZCI6eyJuIjo5LCJyIjoiMiw0LDQsMCw0LDQsNiw2LDIiLCJjIjoiNyw3LDQsNCwwLDUsNSwwLDAifX0',
  steps: [
    // 1
    { hint: "Row 4 has no cloud cells. All its cells are sky.",
      set: [[27,2],[28,2],[29,2],[30,2],[31,2],[32,2],[33,2],[34,2],[35,2]] },
    // 2
    { hint: "Column 5 has no cloud cells. All its cells are sky.",
      set: [[4,2],[13,2],[22,2],[40,2],[49,2],[58,2],[67,2],[76,2]] },
    // 3
    { hint: "Column 8 has no cloud cells. All its cells are sky.",
      set: [[7,2],[16,2],[25,2],[43,2],[52,2],[61,2],[70,2],[79,2]] },
    // 4
    { hint: "Column 9 has no cloud cells. All its cells are sky.",
      set: [[8,2],[17,2],[26,2],[44,2],[53,2],[62,2],[71,2],[80,2]] },
    // 5
    { hint: "Row 7 needs 6 cloud cells. The open cells must all be cloud.",
      set: [[54,1],[55,1],[56,1],[57,1],[59,1],[60,1]] },
    // 6
    { hint: "Row 8 needs 6 cloud cells. The open cells must all be cloud.",
      set: [[63,1],[64,1],[65,1],[66,1],[68,1],[69,1]] },
    // 7
    { hint: "Suppose D6 is a sky cell.\nThen C6 is a sky cell, since clouds are rectangles. This cell would make an L shape, so it is sky.\nThen A6, B6, F6 and G6 are cloud cells, since row 6 needs 4 cloud cells. The open cells must all be cloud.\nNow a rule is broken.\nThat is not possible, so D6 must be a cloud cell.",
      set: [[48,1]] },
    // 8
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[47,1]] },
    // 9
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[46,1]] },
    // 10
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[45,1]] },
    // 11
    { hint: "Row 6 already has its 4 cloud cells. The rest is sky.",
      set: [[50,2],[51,2]] },
    // 12
    { hint: "Suppose F5 is a cloud cell.\nThen G5 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken.\nThat is not possible, so F5 must be a sky cell.",
      set: [[41,2]] },
    // 13
    { hint: "Suppose G5 is a cloud cell.\nNow a rule is broken.\nThat is not possible, so G5 must be a sky cell.",
      set: [[42,2]] },
    // 14
    { hint: "Row 5 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[36,1],[37,1],[38,1],[39,1]] },
    // 15
    { hint: "Column 3 already has its 4 cloud cells. The rest is sky.",
      set: [[2,2],[11,2],[20,2],[74,2]] },
    // 16
    { hint: "Column 4 already has its 4 cloud cells. The rest is sky.",
      set: [[3,2],[12,2],[21,2],[75,2]] },
    // 17
    { hint: "Row 2 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[9,1],[10,1],[14,1],[15,1]] },
    // 18
    { hint: "Row 3 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[18,1],[19,1],[23,1],[24,1]] },
    // 19
    { hint: "Clouds are rectangles. This cell would make an L shape, so it is sky.",
      set: [[73,2]] },
    // 20
    { hint: "Column 2 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[1,1]] },
    // 21
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[0,1]] },
    // 22
    { hint: "Row 1 already has its 2 cloud cells. The rest is sky.",
      set: [[5,2],[6,2]] },
    // 23
    { hint: "Column 1 already has its 7 cloud cells. The rest is sky.",
      set: [[72,2]] },
    // 24
    { hint: "Row 9 needs 2 cloud cells. The open cells must all be cloud.",
      set: [[77,1],[78,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

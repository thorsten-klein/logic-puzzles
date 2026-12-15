// Battleships, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjEwLCJyIjoiMywwLDEsMywwLDQsMSwzLDIsMyIsImMiOiIxLDEsNSwwLDIsMCwyLDUsMSwzIiwiZyI6IjAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAxMDAwMTAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMTAwMDAwMDAwMDIifX0',
  steps: [
    // 1
    { hint: "Row 2 has no ship cells. The rest is water.",
      set: [[10,2],[11,2],[12,2],[13,2],[14,2],[15,2],[16,2],[17,2],[18,2],[19,2]] },
    // 2
    { hint: "Row 3 has 1 ship cell. The rest is water.",
      set: [[20,2],[21,2],[22,2],[23,2],[24,2],[25,2],[26,2],[28,2],[29,2]] },
    // 3
    { hint: "Row 5 has no ship cells. The rest is water.",
      set: [[40,2],[41,2],[42,2],[43,2],[44,2],[45,2],[46,2],[47,2],[48,2],[49,2]] },
    // 4
    { hint: "Row 7 has 1 ship cell. The rest is water.",
      set: [[60,2],[61,2],[63,2],[64,2],[65,2],[66,2],[67,2],[68,2],[69,2]] },
    // 5
    { hint: "Column 2 has 1 ship cell. The rest is water.",
      set: [[31,2],[51,2],[71,2],[81,2],[91,2]] },
    // 6
    { hint: "Column 4 has no ship cells. The rest is water.",
      set: [[3,2],[33,2],[53,2],[73,2],[83,2],[93,2]] },
    // 7
    { hint: "Column 6 has no ship cells. The rest is water.",
      set: [[5,2],[35,2],[55,2],[75,2],[85,2],[95,2]] },
    // 8
    { hint: "Column 9 has 1 ship cell. The rest is water.",
      set: [[8,2],[38,2],[78,2],[88,2],[98,2]] },
    // 9
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[36,2]] },
    // 10
    { hint: "Suppose G9 is a ship part.\nThen A9, C9, E9 and H9 are water cells, since row 9 has 2 ship cells. The rest is water.\nThen H8 and H10 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at H1, H2, H3, H4, H5, H6, H7, H8, H9 and H10: Column 8 has 5 ship cells. The rest is water.\nThat is not possible, so G9 must be a water cell.",
      set: [[86,2]] },
    // 11
    { hint: "Suppose E1 is a ship part.\nThen E4, E8, E9 and E10 are water cells, since column 5 has 2 ship cells. The rest is water.\nThen C4, H4 and J4 are ship parts, since row 4 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a water cell.",
      set: [[4,2]] },
    // 12
    { hint: "Suppose H4 is a water cell.\nThen C4, E4 and J4 are ship parts, since row 4 has 3 ship cells. They must fill the open cells.\nThen E8, E9 and E10 are water cells, since column 5 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a ship part.",
      set: [[37,1]] },
    // 13
    { hint: "Suppose E8 is a ship part.\nThen E4, E9 and E10 are water cells, since column 5 has 2 ship cells. The rest is water.\nThen C4 and J4 are ship parts, since row 4 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E8 must be a water cell.",
      set: [[74,2]] },
    // 14
    { hint: "Suppose E10 is a ship part.\nThen E4 and E9 are water cells, since column 5 has 2 ship cells. The rest is water.\nThen C4 and J4 are ship parts, since row 4 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E10 must be a water cell.",
      set: [[94,2]] },
    // 15
    { hint: "Suppose J4 is a water cell.\nThen C4 and E4 are ship parts, since row 4 has 3 ship cells. They must fill the open cells.\nThen E9 is a water cell, since column 5 has 2 ship cells. The rest is water.\nThen J1 and J6 are ship parts, since column 10 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J4 must be a ship part.",
      set: [[39,1]] },
    // 16
    { hint: "Suppose C4 is a ship part.\nThen E4 is a water cell, since row 4 has 3 ship cells. The rest is water.\nThen E9 is a ship part, since column 5 has 2 ship cells. They must fill the open cells.\nThen A9, C9 and H9 are water cells, since row 9 has 2 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a water cell.",
      set: [[32,2]] },
    // 17
    { hint: "Row 4 has 3 ship cells. They must fill the open cells.",
      set: [[34,1]] },
    // 18
    { hint: "Column 5 has 2 ship cells. The rest is water.",
      set: [[84,2]] },
    // 19
    { hint: "Suppose J1 is a ship part.\nThen J6 is a water cell, since column 10 has 3 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J1 must be a water cell.",
      set: [[9,2]] },
    // 20
    { hint: "Column 10 has 3 ship cells. They must fill the open cells.",
      set: [[59,1]] },
    // 21
    { hint: "Suppose C9 is a water cell.\nThen C1, C6, C8 and C10 are ship parts, since column 3 has 5 ship cells. They must fill the open cells.\nThen A6, G6 and H6 are water cells, since row 6 has 4 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C9 must be a ship part.",
      set: [[82,1]] },
    // 22
    { hint: "Row 9 has 2 ship cells. The rest is water.",
      set: [[80,2],[87,2]] },
    // 23
    { hint: "Suppose A8 is a ship part.\nThen A1, A6 and A10 are water cells, since column 1 has 1 ship cell. The rest is water.\nThen C10, G10 and H10 are ship parts, since row 10 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a water cell.",
      set: [[70,2]] },
    // 24
    { hint: "Row 8 has 3 ship cells. They must fill the open cells.",
      set: [[72,1],[76,1],[77,1]] },
    // 25
    { hint: "Suppose A10 is a ship part.\nThen A1 and A6 are water cells, since column 1 has 1 ship cell. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A10 must be a water cell.",
      set: [[90,2]] },
    // 26
    { hint: "Row 10 has 3 ship cells. They must fill the open cells.",
      set: [[92,1],[96,1],[97,1]] },
    // 27
    { hint: "Column 7 has 2 ship cells. The rest is water.",
      set: [[6,2],[56,2]] },
    // 28
    { hint: "Suppose H1 is a ship part.\nThen H6 is a water cell, since column 8 has 5 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a water cell.",
      set: [[7,2]] },
    // 29
    { hint: "Row 1 has 3 ship cells. They must fill the open cells.",
      set: [[0,1],[2,1]] },
    // 30
    { hint: "Column 1 has 1 ship cell. The rest is water.",
      set: [[50,2]] },
    // 31
    { hint: "Column 3 has 5 ship cells. The rest is water.",
      set: [[52,2]] },
    // 32
    { hint: "Row 6 has 4 ship cells. They must fill the open cells.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

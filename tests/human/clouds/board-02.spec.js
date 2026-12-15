// Clouds, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('clouds', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2xvdWRzIiwiZCI6eyJuIjo2LCJyIjoiMCwyLDIsMiwyLDAiLCJjIjoiMCwwLDAsNCw0LDAifX0',
  steps: [
    // 1
    { hint: "Row 1 has no cloud cells. All its cells are sky.",
      set: [[0,2],[1,2],[2,2],[3,2],[4,2],[5,2]] },
    // 2
    { hint: "Row 6 has no cloud cells. All its cells are sky.",
      set: [[30,2],[31,2],[32,2],[33,2],[34,2],[35,2]] },
    // 3
    { hint: "Column 1 has no cloud cells. All its cells are sky.",
      set: [[6,2],[12,2],[18,2],[24,2]] },
    // 4
    { hint: "Column 2 has no cloud cells. All its cells are sky.",
      set: [[7,2],[13,2],[19,2],[25,2]] },
    // 5
    { hint: "Column 3 has no cloud cells. All its cells are sky.",
      set: [[8,2],[14,2],[20,2],[26,2]] },
    // 6
    { hint: "Column 4 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[9,1],[15,1],[21,1],[27,1]] },
    // 7
    { hint: "Column 5 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[10,1],[16,1],[22,1],[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

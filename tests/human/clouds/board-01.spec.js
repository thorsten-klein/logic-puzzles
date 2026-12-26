// Clouds, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('clouds', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2xvdWRzIiwiZCI6eyJuIjo1LCJyIjoiNCw0LDQsNCwwIiwiYyI6IjQsNCw0LDQsMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 5 has no cloud cells. All its cells are sky.",
      set: [[20,2],[21,2],[22,2],[23,2],[24,2]] },
    // 2
    { hint: "Column 1 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[0,1],[5,1],[10,1],[15,1]] },
    // 3
    { hint: "Column 2 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[1,1],[6,1],[11,1],[16,1]] },
    // 4
    { hint: "Column 3 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[2,1],[7,1],[12,1],[17,1]] },
    // 5
    { hint: "Column 4 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[3,1],[8,1],[13,1],[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

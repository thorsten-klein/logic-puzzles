// Clouds, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('clouds', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY2xvdWRzIiwiZCI6eyJuIjo5LCJyIjoiMCwyLDcsNyw3LDAsNCw0LDAiLCJjIjoiNSw1LDAsNiw2LDAsMywzLDMifX0',
  steps: [
    // 1
    { hint: "Row 1 has no cloud cells. All its cells are sky.",
      set: [[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2]] },
    // 2
    { hint: "Row 6 has no cloud cells. All its cells are sky.",
      set: [[45,2],[46,2],[47,2],[48,2],[49,2],[50,2],[51,2],[52,2],[53,2]] },
    // 3
    { hint: "Row 9 has no cloud cells. All its cells are sky.",
      set: [[72,2],[73,2],[74,2],[75,2],[76,2],[77,2],[78,2],[79,2],[80,2]] },
    // 4
    { hint: "Column 3 has no cloud cells. All its cells are sky.",
      set: [[11,2],[20,2],[29,2],[38,2],[56,2],[65,2]] },
    // 5
    { hint: "Column 4 needs 6 cloud cells. The open cells must all be cloud.",
      set: [[12,1],[21,1],[30,1],[39,1],[57,1],[66,1]] },
    // 6
    { hint: "Column 5 needs 6 cloud cells. The open cells must all be cloud.",
      set: [[13,1],[22,1],[31,1],[40,1],[58,1],[67,1]] },
    // 7
    { hint: "Row 2 already has its 2 cloud cells. The rest is sky.",
      set: [[9,2],[10,2],[14,2],[15,2],[16,2],[17,2]] },
    // 8
    { hint: "Column 1 needs 5 cloud cells. The open cells must all be cloud.",
      set: [[18,1],[27,1],[36,1],[54,1],[63,1]] },
    // 9
    { hint: "Column 2 needs 5 cloud cells. The open cells must all be cloud.",
      set: [[19,1],[28,1],[37,1],[55,1],[64,1]] },
    // 10
    { hint: "Row 7 already has its 4 cloud cells. The rest is sky.",
      set: [[59,2],[60,2],[61,2],[62,2]] },
    // 11
    { hint: "Row 8 already has its 4 cloud cells. The rest is sky.",
      set: [[68,2],[69,2],[70,2],[71,2]] },
    // 12
    { hint: "Column 6 has no cloud cells. All its cells are sky.",
      set: [[23,2],[32,2],[41,2]] },
    // 13
    { hint: "Row 3 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[24,1],[25,1],[26,1]] },
    // 14
    { hint: "Row 4 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[33,1],[34,1],[35,1]] },
    // 15
    { hint: "Row 5 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[42,1],[43,1],[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

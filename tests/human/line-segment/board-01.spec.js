// Line Segment, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo0LCJnIjoiMjAwMjAwMDAwMDAwMDAyMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[0,2]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[1,2]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[2,2]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[3,2]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[4,2]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[5,2]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[6,2]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[7,2]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[8,2]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[9,2]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[10,2]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[11,2]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[12,2]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[13,2]] },
    // 15
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[14,2]] },
    // 16
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[15,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

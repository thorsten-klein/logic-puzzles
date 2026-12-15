// Line Segment, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo1LCJnIjoiMDAwMjAwMDAwMDAwMDAwMDAwMDAwMTAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[1,1]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[2,1]] },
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
    // 17
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[16,2]] },
    // 18
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[17,2]] },
    // 19
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[18,2]] },
    // 20
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[19,2]] },
    // 21
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[20,2]] },
    // 22
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[21,1]] },
    // 23
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[22,1]] },
    // 24
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[23,1]] },
    // 25
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

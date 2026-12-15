// Line Segment, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo3LCJnIjoiMDAyMjEwMDAwMDAwMDIwMDAwMDAwMDIwMDAwMDAwMDEyMDAwMDAwMDAwMjAwMDAwMSJ9fQ',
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
      set: [[4,1]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[5,1]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[6,1]] },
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
      set: [[21,2]] },
    // 23
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[22,2]] },
    // 24
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[23,2]] },
    // 25
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[24,2]] },
    // 26
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[25,2]] },
    // 27
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[26,2]] },
    // 28
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[27,2]] },
    // 29
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[28,2]] },
    // 30
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[29,1]] },
    // 31
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[30,1]] },
    // 32
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[31,1]] },
    // 33
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[32,2]] },
    // 34
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[33,2]] },
    // 35
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[34,2]] },
    // 36
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[35,2]] },
    // 37
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[36,1]] },
    // 38
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[37,1]] },
    // 39
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[38,1]] },
    // 40
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[39,1]] },
    // 41
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[40,1]] },
    // 42
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[41,1]] },
    // 43
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[42,2]] },
    // 44
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[43,1]] },
    // 45
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[44,1]] },
    // 46
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[45,1]] },
    // 47
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[46,1]] },
    // 48
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[47,1]] },
    // 49
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Line Segment, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo4LCJnIjoiMDAwMDAwMjAwMjMwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDIwMjAwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[0,2]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[1,3]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[2,1]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[3,1]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[4,1]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[5,1]] },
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
      set: [[10,3]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[11,1]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[12,1]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[13,1]] },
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
      set: [[19,3]] },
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
      set: [[29,2]] },
    // 31
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[30,2]] },
    // 32
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[31,2]] },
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
      set: [[36,2]] },
    // 38
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[37,2]] },
    // 39
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[38,2]] },
    // 40
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[39,2]] },
    // 41
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[40,2]] },
    // 42
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[41,2]] },
    // 43
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[42,2]] },
    // 44
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[43,2]] },
    // 45
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[44,2]] },
    // 46
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[45,2]] },
    // 47
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[46,2]] },
    // 48
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[47,2]] },
    // 49
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[48,2]] },
    // 50
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[49,2]] },
    // 51
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[50,1]] },
    // 52
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[51,1]] },
    // 53
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[52,1]] },
    // 54
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[53,1]] },
    // 55
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[54,2]] },
    // 56
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[55,2]] },
    // 57
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[56,2]] },
    // 58
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[57,2]] },
    // 59
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[58,1]] },
    // 60
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[59,1]] },
    // 61
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[60,1]] },
    // 62
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[61,1]] },
    // 63
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[62,1]] },
    // 64
    { hint: "No simple step is left. This cell belongs to a segment in this direction.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

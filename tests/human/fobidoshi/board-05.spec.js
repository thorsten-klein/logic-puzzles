// Fobidoshi, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fobidoshi', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZm9iaWRvc2hpIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIwMDAwMDEwMDAxMDEwMDAwMTExMDExMTAwMTExMDAwMTAwMDAxMTAwMDAwMDAwMDAwMDEwMDAwMDAwMDAxMDAwMDAxMDAwMTAwMDAxMTEwMDAwMDExMDExMTAwMDExMTAwMTAxIn19',
  steps: [
    // 1
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[1,2]] },
    // 2
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[6,2]] },
    // 3
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[7,2]] },
    // 4
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[41,2]] },
    // 5
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[15,2]] },
    // 6
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[19,2]] },
    // 7
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[46,2]] },
    // 8
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[47,2]] },
    // 9
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[23,2]] },
    // 10
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[24,2]] },
    // 11
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[28,2]] },
    // 12
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[40,2]] },
    // 13
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[80,2]] },
    // 14
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[56,2]] },
    // 15
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[96,2]] },
    // 16
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[67,2]] },
    // 17
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[74,2]] },
    // 18
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[78,2]] },
    // 19
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[85,2]] },
    // 20
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[89,2]] },
    // 21
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[91,2]] },
    // 22
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[95,2]] },
    // 23
    { hint: "Suppose E1 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a circle.",
      set: [[4,1]] },
    // 24
    { hint: "Suppose I1 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be a circle.",
      set: [[8,1]] },
    // 25
    { hint: "Suppose C2 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a circle.",
      set: [[12,1]] },
    // 26
    { hint: "Suppose C4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a circle.",
      set: [[32,1]] },
    // 27
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[2,2]] },
    // 28
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[42,2]] },
    // 29
    { hint: "Suppose D2 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a circle.",
      set: [[13,1]] },
    // 30
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[10,2]] },
    // 31
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[14,2]] },
    // 32
    { hint: "Suppose A1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 33
    { hint: "Suppose D1 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a circle.",
      set: [[3,1]] },
    // 34
    { hint: "Suppose D4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a circle.",
      set: [[33,1]] },
    // 35
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[30,2]] },
    // 36
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[34,2]] },
    // 37
    { hint: "Suppose F4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a circle.",
      set: [[35,1]] },
    // 38
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[38,2]] },
    // 39
    { hint: "Suppose J3 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J3 must be an empty cell.",
      set: [[29,2]] },
    // 40
    { hint: "Suppose J4 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J4 must be an empty cell.",
      set: [[39,2]] },
    // 41
    { hint: "Suppose D5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a circle.",
      set: [[43,1]] },
    // 42
    { hint: "Suppose F5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a circle.",
      set: [[45,1]] },
    // 43
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[55,2]] },
    // 44
    { hint: "Suppose E5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a circle.",
      set: [[44,1]] },
    // 45
    { hint: "Suppose I5 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I5 must be an empty cell.",
      set: [[48,2]] },
    // 46
    { hint: "Suppose J5 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J5 must be an empty cell.",
      set: [[49,2]] },
    // 47
    { hint: "Suppose H6 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be an empty cell.",
      set: [[57,2]] },
    // 48
    { hint: "Suppose I6 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I6 must be an empty cell.",
      set: [[58,2]] },
    // 49
    { hint: "Suppose J6 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J6 must be an empty cell.",
      set: [[59,2]] },
    // 50
    { hint: "Suppose E7 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a circle.",
      set: [[64,1]] },
    // 51
    { hint: "Suppose F7 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a circle.",
      set: [[65,1]] },
    // 52
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[63,2]] },
    // 53
    { hint: "Suppose C6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a circle.",
      set: [[52,1]] },
    // 54
    { hint: "Suppose D6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a circle.",
      set: [[53,1]] },
    // 55
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[51,2]] },
    // 56
    { hint: "Suppose E6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a circle.",
      set: [[54,1]] },
    // 57
    { hint: "Suppose C7 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a circle.",
      set: [[62,1]] },
    // 58
    { hint: "Suppose I7 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I7 must be an empty cell.",
      set: [[68,2]] },
    // 59
    { hint: "Suppose J7 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J7 must be an empty cell.",
      set: [[69,2]] },
    // 60
    { hint: "Suppose J8 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J8 must be an empty cell.",
      set: [[79,2]] },
    // 61
    { hint: "Suppose A10 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A10 must be an empty cell.",
      set: [[90,2]] },
    // 62
    { hint: "Suppose I10 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I10 must be a circle.",
      set: [[98,1]] },
    // 63
    { hint: "Suppose C9 is a circle.\nThen C8 and B9 are empty cells, since four circles in a line are not allowed. This cell stays empty.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C9 must be an empty cell.",
      set: [[82,2]] },
    // 64
    { hint: "Suppose C8 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a circle.",
      set: [[72,1]] },
    // 65
    { hint: "Suppose D8 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a circle.",
      set: [[73,1]] },
    // 66
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[71,2]] },
    // 67
    { hint: "Suppose B7 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a circle.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

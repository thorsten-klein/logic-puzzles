// Fobidoshi, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fobidoshi', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZm9iaWRvc2hpIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDExMTAxMTEwMTExMDAxMTEwMTExMDAxMDEwMDAwMDEwMDAxMDEwMDAxMDEwMDAwMTAxMTEwMDAwIn19',
  steps: [
    // 1
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[12,2]] },
    // 2
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[16,2]] },
    // 3
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[17,2]] },
    // 4
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[20,2]] },
    // 5
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[48,2]] },
    // 6
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[22,2]] },
    // 7
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[52,2]] },
    // 8
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[53,2]] },
    // 9
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[28,2]] },
    // 10
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[32,2]] },
    // 11
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[56,2]] },
    // 12
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[58,2]] },
    // 13
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[37,2]] },
    // 14
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[41,2]] },
    // 15
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[73,2]] },
    // 16
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[77,2]] },
    // 17
    { hint: "Suppose A8 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a circle.",
      set: [[63,1]] },
    // 18
    { hint: "Suppose D8 is a circle.\nThen B8 and F8 are empty cells, since four circles in a line are not allowed. This cell stays empty.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be an empty cell.",
      set: [[66,2]] },
    // 19
    { hint: "Suppose D7 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be an empty cell.",
      set: [[57,2]] },
    // 20
    { hint: "Suppose G3 is a circle.\nThen G2, F3 and G6 are empty cells, since four circles in a line are not allowed. This cell stays empty.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be an empty cell.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose A5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a circle.",
      set: [[36,1]] },
    // 22
    { hint: "Suppose A6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a circle.",
      set: [[45,1]] },
    // 23
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[18,2]] },
    // 24
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[54,2]] },
    // 25
    { hint: "Suppose A1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 26
    { hint: "Suppose B1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an empty cell.",
      set: [[1,2]] },
    // 27
    { hint: "Suppose C1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 28
    { hint: "Suppose D1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 29
    { hint: "Suppose E1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an empty cell.",
      set: [[4,2]] },
    // 30
    { hint: "Suppose F1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be an empty cell.",
      set: [[5,2]] },
    // 31
    { hint: "Suppose G1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be an empty cell.",
      set: [[6,2]] },
    // 32
    { hint: "Suppose H1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be an empty cell.",
      set: [[7,2]] },
    // 33
    { hint: "Suppose I1 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be an empty cell.",
      set: [[8,2]] },
    // 34
    { hint: "Suppose A2 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an empty cell.",
      set: [[9,2]] },
    // 35
    { hint: "Suppose B2 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an empty cell.",
      set: [[10,2]] },
    // 36
    { hint: "Suppose C2 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be an empty cell.",
      set: [[11,2]] },
    // 37
    { hint: "Suppose E2 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an empty cell.",
      set: [[13,2]] },
    // 38
    { hint: "Suppose F2 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be an empty cell.",
      set: [[14,2]] },
    // 39
    { hint: "Suppose G2 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be an empty cell.",
      set: [[15,2]] },
    // 40
    { hint: "Suppose B3 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[19,2]] },
    // 41
    { hint: "Suppose F3 is a circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be an empty cell.",
      set: [[23,2]] },
    // 42
    { hint: "Suppose B6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a circle.",
      set: [[46,1]] },
    // 43
    { hint: "Suppose G6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a circle.",
      set: [[51,1]] },
    // 44
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[60,2]] },
    // 45
    { hint: "Suppose F6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a circle.",
      set: [[50,1]] },
    // 46
    { hint: "Suppose B8 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a circle.",
      set: [[64,1]] },
    // 47
    { hint: "Suppose F8 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a circle.",
      set: [[68,1]] },
    // 48
    { hint: "Suppose G8 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a circle.",
      set: [[69,1]] },
    // 49
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[70,2]] },
    // 50
    { hint: "Suppose I7 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I7 must be a circle.",
      set: [[62,1]] },
    // 51
    { hint: "Suppose I8 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I8 must be a circle.",
      set: [[71,1]] },
    // 52
    { hint: "Suppose G9 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G9 must be a circle.",
      set: [[78,1]] },
    // 53
    { hint: "Suppose H9 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H9 must be a circle.",
      set: [[79,1]] },
    // 54
    { hint: "Suppose I9 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I9 must be a circle.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

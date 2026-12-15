// Corral, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('corral', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY29ycmFsIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiLi4uNDUuLi4uNS43Li4uLi4uNS44Li4uLi44Li4uLi4uOS4uLi4uLi4uLi4uNDYuLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose F3 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be an inside cell.",
      set: [[19,1]] },
    // 2
    { hint: "Suppose D3 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an outside cell.",
      set: [[17,2]] },
    // 3
    { hint: "Suppose G2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be an inside cell.",
      set: [[13,1]] },
    // 4
    { hint: "Suppose E4 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be an outside cell.",
      set: [[25,2]] },
    // 5
    { hint: "Suppose F1 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be an inside cell.",
      set: [[5,1]] },
    // 6
    { hint: "Suppose C1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an outside cell.",
      set: [[2,2]] },
    // 7
    { hint: "Suppose G1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be an outside cell.",
      set: [[6,2]] },
    // 8
    { hint: "Suppose D2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be an inside cell.",
      set: [[10,1]] },
    // 9
    { hint: "Suppose F2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be an inside cell.",
      set: [[12,1]] },
    // 10
    { hint: "Suppose B2 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an outside cell.",
      set: [[8,2]] },
    // 11
    { hint: "Suppose C3 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an outside cell.",
      set: [[16,2]] },
    // 12
    { hint: "Suppose G4 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be an inside cell.",
      set: [[27,1]] },
    // 13
    { hint: "Suppose E5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an inside cell.",
      set: [[32,1]] },
    // 14
    { hint: "Suppose D4 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an outside cell.",
      set: [[24,2]] },
    // 15
    { hint: "Suppose G5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be an inside cell.",
      set: [[34,1]] },
    // 16
    { hint: "Suppose F6 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be an inside cell.",
      set: [[40,1]] },
    // 17
    { hint: "Suppose G6 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be an inside cell.",
      set: [[41,1]] },
    // 18
    { hint: "Suppose F7 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be an inside cell.",
      set: [[47,1]] },
    // 19
    { hint: "Suppose D5 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be an outside cell.",
      set: [[31,2]] },
    // 20
    { hint: "Suppose G7 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be an inside cell.",
      set: [[48,1]] },
    // 21
    { hint: "Suppose D6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be an outside cell.",
      set: [[38,2]] },
    // 22
    { hint: "Suppose C7 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be an outside cell.",
      set: [[44,2]] },
    // 23
    { hint: "Suppose A1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an outside cell.",
      set: [[0,2]] },
    // 24
    { hint: "Suppose B1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an outside cell.",
      set: [[1,2]] },
    // 25
    { hint: "Suppose A2 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an outside cell.",
      set: [[7,2]] },
    // 26
    { hint: "Suppose A3 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an outside cell.",
      set: [[14,2]] },
    // 27
    { hint: "Suppose B3 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an outside cell.",
      set: [[15,2]] },
    // 28
    { hint: "Suppose A4 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an outside cell.",
      set: [[21,2]] },
    // 29
    { hint: "Suppose B4 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be an outside cell.",
      set: [[22,2]] },
    // 30
    { hint: "Suppose C4 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an outside cell.",
      set: [[23,2]] },
    // 31
    { hint: "Suppose A5 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be an outside cell.",
      set: [[28,2]] },
    // 32
    { hint: "Suppose B5 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be an outside cell.",
      set: [[29,2]] },
    // 33
    { hint: "Suppose C5 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be an outside cell.",
      set: [[30,2]] },
    // 34
    { hint: "Suppose A6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be an outside cell.",
      set: [[35,2]] },
    // 35
    { hint: "Suppose B6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be an outside cell.",
      set: [[36,2]] },
    // 36
    { hint: "Suppose C6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be an outside cell.",
      set: [[37,2]] },
    // 37
    { hint: "Suppose E6 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be an inside cell.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

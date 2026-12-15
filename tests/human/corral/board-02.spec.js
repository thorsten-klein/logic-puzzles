// Corral, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('corral', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY29ycmFsIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4uLi4uLi4uLjkuLi4uLjk5Njc4Li5iLi4uNy4uLi4uLi44In19',
  steps: [
    // 1
    { hint: "Suppose F1 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be an inside cell.",
      set: [[5,1]] },
    // 2
    { hint: "Suppose C2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be an inside cell.",
      set: [[8,1]] },
    // 3
    { hint: "Suppose D2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be an inside cell.",
      set: [[9,1]] },
    // 4
    { hint: "Suppose F2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be an inside cell.",
      set: [[11,1]] },
    // 5
    { hint: "Suppose C3 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an inside cell.",
      set: [[14,1]] },
    // 6
    { hint: "Suppose D3 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an inside cell.",
      set: [[15,1]] },
    // 7
    { hint: "Suppose D4 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an inside cell.",
      set: [[21,1]] },
    // 8
    { hint: "Suppose E4 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be an inside cell.",
      set: [[22,1]] },
    // 9
    { hint: "Suppose C1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an outside cell.",
      set: [[2,2]] },
    // 10
    { hint: "Suppose A3 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an outside cell.",
      set: [[12,2]] },
    // 11
    { hint: "Suppose A5 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be an outside cell.",
      set: [[24,2]] },
    // 12
    { hint: "Suppose C5 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be an outside cell.",
      set: [[26,2]] },
    // 13
    { hint: "Suppose E5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an inside cell.",
      set: [[28,1]] },
    // 14
    { hint: "Suppose F5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be an inside cell.",
      set: [[29,1]] },
    // 15
    { hint: "Suppose B3 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an outside cell.",
      set: [[13,2]] },
    // 16
    { hint: "Suppose E1 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an inside cell.",
      set: [[4,1]] },
    // 17
    { hint: "Suppose B5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be an inside cell.",
      set: [[25,1]] },
    // 18
    { hint: "Suppose B6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be an outside cell.",
      set: [[31,2]] },
    // 19
    { hint: "Suppose A6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be an outside cell.",
      set: [[30,2]] },
    // 20
    { hint: "Suppose C6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be an outside cell.",
      set: [[32,2]] },
    // 21
    { hint: "Suppose D6 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be an inside cell.",
      set: [[33,1]] },
    // 22
    { hint: "Suppose D1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an outside cell.",
      set: [[3,2]] },
    // 23
    { hint: "Suppose E6 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be an inside cell.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

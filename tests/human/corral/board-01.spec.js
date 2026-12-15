// Corral, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('corral', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY29ycmFsIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uMi4uLi4uLi40Li44Li4uLjcuLi4uNyJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an inside cell.",
      set: [[9,1]] },
    // 2
    { hint: "Suppose C3 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an inside cell.",
      set: [[12,1]] },
    // 3
    { hint: "Suppose D3 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an inside cell.",
      set: [[13,1]] },
    // 4
    { hint: "Suppose B2 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an outside cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose D2 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be an outside cell.",
      set: [[8,2]] },
    // 6
    { hint: "Suppose C2 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be an outside cell.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose A3 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an outside cell.",
      set: [[10,2]] },
    // 8
    { hint: "Suppose E1 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an inside cell.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose C1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an outside cell.",
      set: [[2,2]] },
    // 10
    { hint: "Suppose A1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an outside cell.",
      set: [[0,2]] },
    // 11
    { hint: "Suppose B1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an outside cell.",
      set: [[1,2]] },
    // 12
    { hint: "Suppose A2 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an outside cell.",
      set: [[5,2]] },
    // 13
    { hint: "Suppose B4 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be an outside cell.",
      set: [[16,2]] },
    // 14
    { hint: "Suppose C4 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an inside cell.",
      set: [[17,1]] },
    // 15
    { hint: "Suppose D4 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an inside cell.",
      set: [[18,1]] },
    // 16
    { hint: "Suppose C5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be an inside cell.",
      set: [[22,1]] },
    // 17
    { hint: "Suppose D5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be an inside cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

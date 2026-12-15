// Corral, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('corral', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY29ycmFsIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiLi4uLi4uNi4uLi4uYS4uNTkuLi4uLi4uLi4uLi44Li5iLjguMi4uLjguLi4uLi44LiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be an inside cell.",
      set: [[10,1]] },
    // 2
    { hint: "Suppose E2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an inside cell.",
      set: [[11,1]] },
    // 3
    { hint: "Suppose E3 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be an inside cell.",
      set: [[18,1]] },
    // 4
    { hint: "Suppose F3 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be an inside cell.",
      set: [[19,1]] },
    // 5
    { hint: "Suppose B4 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be an outside cell.",
      set: [[22,2]] },
    // 6
    { hint: "Suppose E4 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be an inside cell.",
      set: [[25,1]] },
    // 7
    { hint: "Suppose F4 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be an inside cell.",
      set: [[26,1]] },
    // 8
    { hint: "Suppose C5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be an inside cell.",
      set: [[30,1]] },
    // 9
    { hint: "Suppose D5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be an inside cell.",
      set: [[31,1]] },
    // 10
    { hint: "Suppose A4 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an outside cell.",
      set: [[21,2]] },
    // 11
    { hint: "Suppose F5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be an inside cell.",
      set: [[33,1]] },
    // 12
    { hint: "Suppose A6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be an outside cell.",
      set: [[35,2]] },
    // 13
    { hint: "Suppose C6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be an outside cell.",
      set: [[37,2]] },
    // 14
    { hint: "Suppose D3 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an inside cell.",
      set: [[17,1]] },
    // 15
    { hint: "Suppose B2 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an outside cell.",
      set: [[8,2]] },
    // 16
    { hint: "Suppose A3 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an outside cell.",
      set: [[14,2]] },
    // 17
    { hint: "Suppose C2 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be an inside cell.",
      set: [[9,1]] },
    // 18
    { hint: "Suppose G3 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be an outside cell.",
      set: [[20,2]] },
    // 19
    { hint: "Suppose C1 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an inside cell.",
      set: [[2,1]] },
    // 20
    { hint: "Suppose D1 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an inside cell.",
      set: [[3,1]] },
    // 21
    { hint: "Suppose E1 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an inside cell.",
      set: [[4,1]] },
    // 22
    { hint: "Suppose F1 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be an inside cell.",
      set: [[5,1]] },
    // 23
    { hint: "Suppose G2 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be an outside cell.",
      set: [[13,2]] },
    // 24
    { hint: "Suppose B1 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an inside cell.",
      set: [[1,1]] },
    // 25
    { hint: "Suppose A1 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an outside cell.",
      set: [[0,2]] },
    // 26
    { hint: "Suppose A2 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an outside cell.",
      set: [[7,2]] },
    // 27
    { hint: "Suppose C4 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an inside cell.",
      set: [[23,1]] },
    // 28
    { hint: "Suppose D4 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an inside cell.",
      set: [[24,1]] },
    // 29
    { hint: "Suppose B7 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be an outside cell.",
      set: [[43,2]] },
    // 30
    { hint: "Suppose A5 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be an inside cell.",
      set: [[28,1]] },
    // 31
    { hint: "Suppose E6 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be an outside cell.",
      set: [[39,2]] },
    // 32
    { hint: "Suppose G6 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be an inside cell.",
      set: [[41,1]] },
    // 33
    { hint: "Suppose G4 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be an outside cell.",
      set: [[27,2]] },
    // 34
    { hint: "Suppose A7 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be an outside cell.",
      set: [[42,2]] },
    // 35
    { hint: "Suppose G7 is an inside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be an outside cell.",
      set: [[48,2]] },
    // 36
    { hint: "Suppose E7 is an outside cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be an inside cell.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

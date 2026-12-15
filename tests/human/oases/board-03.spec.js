// Oases, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjcsImMiOjcsImciOiIuLi4uLi4uLi4uLi4wMi4uMDUuLi4uLi4wNi4uLi4uLi4uLi4uLi4uMDYwMTAyLi4uLi4uLi4uLi4uMDIwNi4uLi4uLi4uLi4uLi4uMDYuLi4uMDUuLi4uMDEuLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all white.",
      set: [[28,1]] },
    // 2
    { hint: "No 2×2 block may be all white.",
      set: [[23,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 6
    { hint: "Suppose D5 is a shaded cell.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 7
    { hint: "No 2×2 block may be all white.",
      set: [[37,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 9
    { hint: "Suppose A7 is a shaded cell.\nThen B7 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 10
    { hint: "No 2×2 block may be all white.",
      set: [[43,1]] },
    // 11
    { hint: "Suppose D7 is a shaded cell.\nThen E7 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[45,2]] },
    // 12
    { hint: "Suppose E1 is a shaded cell.\nThen D1, F1 and E2 are white cells, since shaded cells must never touch by a side.\nThen G2 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 13
    { hint: "Suppose A3 is a shaded cell.\nThen A2 and B3 are white cells, since shaded cells must never touch by a side.\nThen C2 is a shaded cell, since no 2×2 block may be all white.\nThen D2 and C1 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[14,2]] },
    // 14
    { hint: "No 2×2 block may be all white.",
      set: [[15,1]] },
    // 15
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[7,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 17
    { hint: "Suppose B1 is a shaded cell.\nThen C1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 18
    { hint: "Suppose D1 is a shaded cell.\nThen C1 and D2 are white cells, since shaded cells must never touch by a side.\nThen C2 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 19
    { hint: "Suppose D3 is a shaded cell.\nThen D2 and E3 are white cells, since shaded cells must never touch by a side.\nThen E2 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 20
    { hint: "Suppose F1 is a white cell.\nThen E2 and G2 are shaded cells, since no 2×2 block may be all white.\nThen D2 and E3 are white cells, since shaded cells must never touch by a side.\nThen E4 is a shaded cell, since no 2×2 block may be all white.\nThen F4 and E5 are white cells, since shaded cells must never touch by a side.\nThen E6 is a shaded cell, since no 2×2 block may be all white.\nThen F6 and E7 are white cells, since shaded cells must never touch by a side.\nThen C2 is a shaded cell, since no 2×2 block may be all white.\nThen C1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 21
    { hint: "Suppose G2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 22
    { hint: "No 2×2 block may be all white.",
      set: [[19,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 24
    { hint: "No 2×2 block may be all white.",
      set: [[25,1]] },
    // 25
    { hint: "No 2×2 block may be all white.",
      set: [[26,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 27
    { hint: "No 2×2 block may be all white.",
      set: [[39,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 30
    { hint: "Suppose F5 is a shaded cell.\nThen G5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[33,2]] },
    // 31
    { hint: "No 2×2 block may be all white.",
      set: [[34,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 33
    { hint: "Suppose F7 is a white cell.\nThen G7 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a shaded cell.",
      set: [[47,1]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 35
    { hint: "Suppose C1 is a white cell.\nThen C2 is a shaded cell, since no 2×2 block may be all white.\nThen D2 is a white cell, since shaded cells must never touch by a side.\nThen E2 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 37
    { hint: "No 2×2 block may be all white.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

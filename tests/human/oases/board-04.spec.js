// Oases, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMS4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjAxLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjA3Li4uLjA0Li4wMS4uMDYuLi4uMDguLi4uMDQuLi4uLi4uLi4uLi4wOC4uLi4uLi4uLi4uLi4uLi4wNzAxMDYuLjA2Li4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose F4 is a white cell.\nThen F5 is a shaded cell, since no 2×2 block may be all white.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nThen D4 is a shaded cell, since no 2×2 block may be all white.\nThen D3 and C4 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[29,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 4
    { hint: "No 2×2 block may be all white.",
      set: [[46,1]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 6
    { hint: "Suppose H4 is a shaded cell.\nThen H3 and H5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a white cell.",
      set: [[31,2]] },
    // 7
    { hint: "No 2×2 block may be all white.",
      set: [[39,1]] },
    // 8
    { hint: "Suppose E5 is a shaded cell.\nThen E6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[36,2]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[27,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 12
    { hint: "No 2×2 block may be all white.",
      set: [[44,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[52,2]] },
    // 15
    { hint: "Suppose E2 is a white cell.\nThen E3 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[12,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 19
    { hint: "Suppose F7 is a shaded cell.\nThen F8 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a white cell.",
      set: [[53,2]] },
    // 20
    { hint: "Suppose D7 is a shaded cell.\nThen C7 and D8 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[51,2]] },
    // 21
    { hint: "Suppose G2 is a shaded cell.\nThen G1, H2 and G3 are white cells, since shaded cells must never touch by a side.\nThen H3 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 22
    { hint: "No 2×2 block may be all white.",
      set: [[22,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 24
    { hint: "Suppose H2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a shaded cell.",
      set: [[15,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 26
    { hint: "Suppose F1 is a white cell.\nThen G1 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 28
    { hint: "Suppose D1 is a shaded cell.\nThen C1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 29
    { hint: "Suppose C1 is a white cell.\nThen C2 is a shaded cell, since no 2×2 block may be all white.\nThen B2 and C3 are white cells, since shaded cells must never touch by a side.\nThen B3 is a shaded cell, since no 2×2 block may be all white.\nThen A3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[10,2]] },
    // 32
    { hint: "No 2×2 block may be all white.",
      set: [[18,1]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 34
    { hint: "Suppose A2 is a shaded cell.\nThen B2 and A3 are white cells, since shaded cells must never touch by a side.\nThen A4 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[8,2]] },
    // 35
    { hint: "No 2×2 block may be all white.",
      set: [[9,1]] },
    // 36
    { hint: "Suppose B6 is a shaded cell.\nThen B5, A6, C6 and B7 are white cells, since shaded cells must never touch by a side.\nThen C7, A4 and C5 are shaded cells, since no 2×2 block may be all white.\nThen A3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[41,2]] },
    // 37
    { hint: "Suppose B5 is a shaded cell.\nThen C5 is a white cell, since shaded cells must never touch by a side.\nThen C6 is a shaded cell, since no 2×2 block may be all white.\nThen C7 is a white cell, since shaded cells must never touch by a side.\nThen D8 is a shaded cell, since no 2×2 block may be all white.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nThen F8 is a shaded cell, since no 2×2 block may be all white.\nThen G8 is a white cell, since shaded cells must never touch by a side.\nThen H8 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[33,2]] },
    // 38
    { hint: "No 2×2 block may be all white.",
      set: [[24,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 40
    { hint: "No 2×2 block may be all white.",
      set: [[34,1]] },
    // 41
    { hint: "No 2×2 block may be all white.",
      set: [[40,1]] },
    // 42
    { hint: "Shaded cells must never touch by a side.",
      set: [[42,2]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 44
    { hint: "No 2×2 block may be all white.",
      set: [[50,1]] },
    // 45
    { hint: "Shaded cells must never touch by a side.",
      set: [[49,2]] },
    // 46
    { hint: "No 2×2 block may be all white.",
      set: [[57,1]] },
    // 47
    { hint: "Suppose D8 is a shaded cell.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nThen F8 is a shaded cell, since no 2×2 block may be all white.\nThen G8 is a white cell, since shaded cells must never touch by a side.\nThen H8 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a white cell.",
      set: [[59,2]] },
    // 48
    { hint: "No 2×2 block may be all white.",
      set: [[60,1]] },
    // 49
    { hint: "Shaded cells must never touch by a side.",
      set: [[61,2]] },
    // 50
    { hint: "No 2×2 block may be all white.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

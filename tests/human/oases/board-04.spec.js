// Oases, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLi4uLi4uLjA0Li4wMi4uLi4uLjAzLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4wMi4uMDQuLjA1Li4wMS4uMDEuLi4uLi4uLi4uLi4wMS4uMDEuLi4uLi4uLi4uMDQuLi4uLi4uLi4uMDQuLi4uLi4uLi4uLi4uLjAyLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose H4 is a white cell.\nThen G5 is a shaded cell, since no 2×2 block may be all white.\nThen F5 and G6 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a shaded cell.",
      set: [[31,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 3
    { hint: "Suppose A6 is a white cell.\nThen B5 is a shaded cell, since no 2×2 block may be all white.\nThen C5 and B4 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[40,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 5
    { hint: "Suppose B4 is a shaded cell.\nThen B3 and B5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[25,2]] },
    // 6
    { hint: "No 2×2 block may be all white.",
      set: [[33,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 8
    { hint: "Suppose H7 is a shaded cell.\nThen G7 and H8 are white cells, since shaded cells must never touch by a side.\nThen G8 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a white cell.",
      set: [[55,2]] },
    // 9
    { hint: "Suppose G5 is a white cell.\nThen G6 is a shaded cell, since no 2×2 block may be all white.\nThen F6 and G7 are white cells, since shaded cells must never touch by a side.\nThen G8 is a shaded cell, since no 2×2 block may be all white.\nThen H8 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a shaded cell.",
      set: [[38,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 12
    { hint: "No 2×2 block may be all white.",
      set: [[54,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[62,2]] },
    // 14
    { hint: "Suppose F6 is a shaded cell.\nThen E6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[45,2]] },
    // 15
    { hint: "Suppose F4 is a white cell.\nThen E5 is a shaded cell, since no 2×2 block may be all white.\nThen D5 and E6 are white cells, since shaded cells must never touch by a side.\nThen E7 is a shaded cell, since no 2×2 block may be all white.\nThen D7 and E8 are white cells, since shaded cells must never touch by a side.\nThen D4 is a shaded cell, since no 2×2 block may be all white.\nThen D3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[29,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 17
    { hint: "Suppose G3 is a shaded cell.\nThen G2 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[22,2]] },
    // 18
    { hint: "Suppose D6 is a shaded cell.\nThen D5, C6, E6 and D7 are white cells, since shaded cells must never touch by a side.\nThen E7 is a shaded cell, since no 2×2 block may be all white.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nThen D4 and E5 are shaded cells, since no 2×2 block may be all white.\nThen D3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[43,2]] },
    // 19
    { hint: "Suppose C7 is a shaded cell.\nThen C6, B7, D7 and C8 are white cells, since shaded cells must never touch by a side.\nThen D5 is a shaded cell, since no 2×2 block may be all white.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nThen E6 is a shaded cell, since no 2×2 block may be all white.\nThen E7 is a white cell, since shaded cells must never touch by a side.\nThen E8 is a shaded cell, since no 2×2 block may be all white.\nThen D8 and D4 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[50,2]] },
    // 20
    { hint: "Suppose C6 is a white cell.\nThen D5 is a shaded cell, since no 2×2 block may be all white.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nThen E6, B7 and D7 are shaded cells, since no 2×2 block may be all white.\nThen E7 is a white cell, since no 2×2 block may be all white.\nThen B8 and D8 are white cells, since shaded cells must never touch by a side.\nThen E8 is a shaded cell, since no 2×2 block may be all white.\nThen D4 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[42,1]] },
    // 21
    { hint: "Suppose B7 is a shaded cell.\nThen B8 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[49,2]] },
    // 22
    { hint: "Suppose D7 is a shaded cell.\nThen E7 and D8 are white cells, since shaded cells must never touch by a side.\nThen E8 and E6 are shaded cells, since no 2×2 block may be all white.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[51,2]] },
    // 23
    { hint: "Suppose E5 is a shaded cell.\nThen D5 and E6 are white cells, since shaded cells must never touch by a side.\nThen E7 is a shaded cell, since no 2×2 block may be all white.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nThen D4 is a shaded cell, since no 2×2 block may be all white.\nThen D3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[36,2]] },
    // 24
    { hint: "No 2×2 block may be all white.",
      set: [[44,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[52,2]] },
    // 26
    { hint: "No 2×2 block may be all white.",
      set: [[60,1]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[59,2]] },
    // 28
    { hint: "No 2×2 block may be all white.",
      set: [[58,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[57,2]] },
    // 30
    { hint: "No 2×2 block may be all white.",
      set: [[56,1]] },
    // 31
    { hint: "Suppose H8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H8 must be a white cell.",
      set: [[63,2]] },
    // 32
    { hint: "Suppose D4 is a shaded cell.\nThen D3 and D5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[27,2]] },
    // 33
    { hint: "No 2×2 block may be all white.",
      set: [[35,1]] },
    // 34
    { hint: "Suppose A3 is a white cell.\nThen B3 is a shaded cell, since no 2×2 block may be all white.\nThen C3 is a white cell, since shaded cells must never touch by a side.\nThen D3 is a shaded cell, since no 2×2 block may be all white.\nThen E3, B2 and D2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[16,1]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 37
    { hint: "No 2×2 block may be all white.",
      set: [[18,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 39
    { hint: "No 2×2 block may be all white.",
      set: [[20,1]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 41
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[9,1]] },
    // 42
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 43
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 44
    { hint: "Suppose D1 is a white cell.\nThen D2 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 45
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 46
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 47
    { hint: "Suppose F1 is a shaded cell.\nThen F2 is a white cell, since shaded cells must never touch by a side.\nThen G2 is a shaded cell, since no 2×2 block may be all white.\nThen H2 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 48
    { hint: "No 2×2 block may be all white.",
      set: [[13,1]] },
    // 49
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 50
    { hint: "No 2×2 block may be all white.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Oases, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjksImMiOjksImciOiIuLi4uLi4uLjAyLi4uLi4uLi4uLi4uLi4wMi4uLi4uLi4uLi4uLi4uMDMuLi4uLi4uLi4uLi4uLi4uLi4uLi4uMDIuLi4uLi4wMy4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjAzMDIuLi4uMDIwMzAyLi4uLi4uMDIuLi4uMDEuLi4uLi4uLi4uLi4uLjAyLi4uLi4uLi4uLi4uMDIuLi4uMDEifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all white.",
      set: [[58,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[57,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[67,2]] },
    // 4
    { hint: "Suppose E5 is a shaded cell.\nThen E4, D5 and F5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[40,2]] },
    // 5
    { hint: "No 2×2 block may be all white.",
      set: [[41,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[42,2]] },
    // 7
    { hint: "Suppose B9 is a shaded cell.\nThen B8, A9 and C9 are white cells, since shaded cells must never touch by a side.\nThen A8 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B9 must be a white cell.",
      set: [[73,2]] },
    // 8
    { hint: "Suppose G6 is a white cell.\nThen G7 is a shaded cell, since no 2×2 block may be all white.\nThen H7 and G8 are white cells, since shaded cells must never touch by a side.\nThen I8 and H6 are shaded cells, since no 2×2 block may be all white.\nThen H5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[51,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[52,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 11
    { hint: "No 2×2 block may be all white.",
      set: [[61,1]] },
    // 12
    { hint: "Suppose I8 is a white cell.\nThen H9 is a shaded cell, since no 2×2 block may be all white.\nThen G9 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I8 must be a shaded cell.",
      set: [[71,1]] },
    // 13
    { hint: "Suppose H9 is a shaded cell.\nThen G9 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H9 must be a white cell.",
      set: [[79,2]] },
    // 14
    { hint: "Suppose I4 is a shaded cell.\nThen I3, H4 and I5 are white cells, since shaded cells must never touch by a side.\nThen H5 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I4 must be a white cell.",
      set: [[35,2]] },
    // 15
    { hint: "Suppose F8 is a white cell.\nThen G8 and E9 are shaded cells, since no 2×2 block may be all white.\nThen G9 and D9 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a shaded cell.",
      set: [[68,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[69,2]] },
    // 17
    { hint: "No 2×2 block may be all white.",
      set: [[78,1]] },
    // 18
    { hint: "Suppose E9 is a shaded cell.\nThen D9 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E9 must be a white cell.",
      set: [[76,2]] },
    // 19
    { hint: "Suppose C9 is a shaded cell.\nThen C8 and D9 are white cells, since shaded cells must never touch by a side.\nThen D8 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C9 must be a white cell.",
      set: [[74,2]] },
    // 20
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 23
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 26
    { hint: "No 2×2 block may be all white.",
      set: [[13,1]] },
    // 27
    { hint: "No 2×2 block may be all white.",
      set: [[21,1]] },
    // 28
    { hint: "No 2×2 block may be all white.",
      set: [[22,2]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 31
    { hint: "Suppose F1 is a shaded cell.\nThen G1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 32
    { hint: "Suppose B2 is a shaded cell.\nThen B3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[10,2]] },
    // 33
    { hint: "No 2×2 block may be all white.",
      set: [[19,1]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 36
    { hint: "Suppose A4 is a white cell.\nThen B5 is a shaded cell, since no 2×2 block may be all white.\nThen C5 and B6 are white cells, since shaded cells must never touch by a side.\nThen A6 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[27,1]] },
    // 37
    { hint: "Suppose C4 is a shaded cell.\nThen C5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[29,2]] },
    // 38
    { hint: "Suppose B5 is a shaded cell.\nThen C5 and B6 are white cells, since shaded cells must never touch by a side.\nThen A6 and D5 are shaded cells, since no 2×2 block may be all white.\nThen D6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[37,2]] },
    // 39
    { hint: "No 2×2 block may be all white.",
      set: [[38,1]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 41
    { hint: "No 2×2 block may be all white.",
      set: [[31,1]] },
    // 42
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 43
    { hint: "No 2×2 block may be all white.",
      set: [[48,1]] },
    // 44
    { hint: "Suppose F3 is a shaded cell.\nThen G3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[23,2]] },
    // 45
    { hint: "Suppose C7 is a shaded cell.\nThen C8 is a white cell, since shaded cells must never touch by a side.\nThen B8 is a shaded cell, since no 2×2 block may be all white.\nThen A8 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[56,2]] },
    // 46
    { hint: "No 2×2 block may be all white.",
      set: [[46,1]] },
    // 47
    { hint: "Shaded cells must never touch by a side.",
      set: [[45,2]] },
    // 48
    { hint: "Suppose A8 is a shaded cell.\nThen B8 and A9 are white cells, since shaded cells must never touch by a side.\nThen C8 is a shaded cell, since no 2×2 block may be all white.\nThen D8 is a white cell, since shaded cells must never touch by a side.\nThen D9 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a white cell.",
      set: [[63,2]] },
    // 49
    { hint: "No 2×2 block may be all white.",
      set: [[64,1]] },
    // 50
    { hint: "Shaded cells must never touch by a side.",
      set: [[65,2]] },
    // 51
    { hint: "No 2×2 block may be all white.",
      set: [[66,1]] },
    // 52
    { hint: "Shaded cells must never touch by a side.",
      set: [[75,2]] },
    // 53
    { hint: "Suppose A9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a white cell.",
      set: [[72,2]] },
    // 54
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 55
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 56
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 57
    { hint: "No 2×2 block may be all white.",
      set: [[24,1]] },
    // 58
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 59
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 60
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[17,1]] },
    // 61
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 62
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 63
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 64
    { hint: "No 2×2 block may be all white.",
      set: [[34,1]] },
    // 65
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 66
    { hint: "No 2×2 block may be all white.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Oases, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjksImMiOjksImciOiIuLi4uMDIuLi4uLi4wMS4uLi4uLjAyLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uMDEuLi4uMDIwMi4uLi4wNy4uMDMuLi4uLi4uLjA2Li4uLi4uMDEuLjAzLi4wNS4uLi4uLi4uLi4wMi4uLi4uLi4uLi4uLi4uMDYuLi4uLi4uLi4uLi4uLi4uLi4wMzAzLi4wNS4uLi4wNi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose F6 is a white cell.\nThen G5 and G7 are shaded cells, since no 2×2 block may be all white.\nThen H7 and G4 are white cells, since shaded cells must never touch by a side.\nThen G3 is a shaded cell, since no 2×2 block may be all white.\nThen H3 and G2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[50,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[49,2]] },
    // 3
    { hint: "Suppose G3 is a white cell.\nThen G4 is a shaded cell, since no 2×2 block may be all white.\nThen H4 and G5 are white cells, since shaded cells must never touch by a side.\nThen H6 is a shaded cell, since no 2×2 block may be all white.\nThen I6 and H7 are white cells, since shaded cells must never touch by a side.\nThen G7 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a shaded cell.",
      set: [[24,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 7
    { hint: "No 2×2 block may be all white.",
      set: [[42,1]] },
    // 8
    { hint: "Suppose F1 is a shaded cell.\nThen E1 and F2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[14,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 11
    { hint: "Suppose H4 is a white cell.\nThen I4 is a shaded cell, since no 2×2 block may be all white.\nThen I5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a shaded cell.",
      set: [[34,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 13
    { hint: "Suppose I5 is a shaded cell.\nThen I6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I5 must be a white cell.",
      set: [[44,2]] },
    // 14
    { hint: "Suppose E3 is a white cell.\nThen E4 is a shaded cell, since no 2×2 block may be all white.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[22,1]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 17
    { hint: "No 2×2 block may be all white.",
      set: [[40,1]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 19
    { hint: "Suppose H1 is a shaded cell.\nThen I1 and H2 are white cells, since shaded cells must never touch by a side.\nThen I2 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 20
    { hint: "No 2×2 block may be all white.",
      set: [[16,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 22
    { hint: "Suppose H6 is a shaded cell.\nThen I6 and H7 are white cells, since shaded cells must never touch by a side.\nThen G7 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a white cell.",
      set: [[52,2]] },
    // 23
    { hint: "No 2×2 block may be all white.",
      set: [[53,1]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[62,2]] },
    // 25
    { hint: "Suppose I1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be a white cell.",
      set: [[8,2]] },
    // 26
    { hint: "Suppose D1 is a shaded cell.\nThen E1 and D2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 27
    { hint: "Suppose E1 is a white cell.\nThen D2 is a shaded cell, since no 2×2 block may be all white.\nThen C2 is a white cell, since shaded cells must never touch by a side.\nThen B1 is a shaded cell, since no 2×2 block may be all white.\nThen A1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 28
    { hint: "Suppose C2 is a white cell.\nThen B1 and D2 are shaded cells, since no 2×2 block may be all white.\nThen A1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[11,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 31
    { hint: "No 2×2 block may be all white.",
      set: [[29,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 33
    { hint: "No 2×2 block may be all white.",
      set: [[36,1]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 35
    { hint: "Suppose A3 is a shaded cell.\nThen A2 and B3 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[18,2]] },
    // 36
    { hint: "No 2×2 block may be all white.",
      set: [[19,1]] },
    // 37
    { hint: "Suppose B1 is a shaded cell.\nThen A1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 38
    { hint: "Suppose A1 is a white cell.\nThen A2 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 40
    { hint: "Suppose G7 is a white cell.\nThen H7 and F8 are shaded cells, since no 2×2 block may be all white.\nThen E8 and F9 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a shaded cell.",
      set: [[60,1]] },
    // 41
    { hint: "Shaded cells must never touch by a side.",
      set: [[61,2]] },
    // 42
    { hint: "No 2×2 block may be all white.",
      set: [[71,1]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[80,2]] },
    // 44
    { hint: "Suppose G9 is a white cell.\nThen H9 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G9 must be a shaded cell.",
      set: [[78,1]] },
    // 45
    { hint: "Shaded cells must never touch by a side.",
      set: [[77,2]] },
    // 46
    { hint: "Shaded cells must never touch by a side.",
      set: [[79,2]] },
    // 47
    { hint: "Suppose F8 is a shaded cell.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a white cell.",
      set: [[68,2]] },
    // 48
    { hint: "Suppose D8 is a shaded cell.\nThen D7, C8 and E8 are white cells, since shaded cells must never touch by a side.\nThen E9 and E7 are shaded cells, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a white cell.",
      set: [[66,2]] },
    // 49
    { hint: "Suppose D7 is a shaded cell.\nThen D6, C7 and E7 are white cells, since shaded cells must never touch by a side.\nThen E8 is a shaded cell, since no 2×2 block may be all white.\nThen E9 is a white cell, since shaded cells must never touch by a side.\nThen C6 is a shaded cell, since no 2×2 block may be all white.\nThen B6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[57,2]] },
    // 50
    { hint: "Suppose C7 is a shaded cell.\nThen C6, B7 and C8 are white cells, since shaded cells must never touch by a side.\nThen C9 is a shaded cell, since no 2×2 block may be all white.\nThen B9 is a white cell, since shaded cells must never touch by a side.\nThen B6 and D6 are shaded cells, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[56,2]] },
    // 51
    { hint: "No 2×2 block may be all white.",
      set: [[65,1]] },
    // 52
    { hint: "Shaded cells must never touch by a side.",
      set: [[64,2]] },
    // 53
    { hint: "Shaded cells must never touch by a side.",
      set: [[74,2]] },
    // 54
    { hint: "Suppose B6 is a white cell.\nThen C6 is a shaded cell, since no 2×2 block may be all white.\nThen D6 is a white cell, since shaded cells must never touch by a side.\nThen E7 is a shaded cell, since no 2×2 block may be all white.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nThen E9 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[46,1]] },
    // 55
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 56
    { hint: "No 2×2 block may be all white.",
      set: [[48,1]] },
    // 57
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 58
    { hint: "Suppose A7 is a shaded cell.\nThen A8 is a white cell, since shaded cells must never touch by a side.\nThen B9 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[54,2]] },
    // 59
    { hint: "No 2×2 block may be all white.",
      set: [[63,1]] },
    // 60
    { hint: "Suppose B9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B9 must be a white cell.",
      set: [[73,2]] },
    // 61
    { hint: "Suppose E7 is a shaded cell.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nThen E9 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a white cell.",
      set: [[58,2]] },
    // 62
    { hint: "No 2×2 block may be all white.",
      set: [[67,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

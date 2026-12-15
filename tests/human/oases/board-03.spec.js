// Oases, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjcsImMiOjcsImciOiIuLjAxLi4wMjAxLi4wMi4uMDMuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uMDMuLi4uLi4uLi4uLi4uLjAzMDMuLi4uLi4wNC4uLi4uLi4uLi4wMi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 3
    { hint: "Suppose G2 is a shaded cell.\nThen G3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose D2 is a shaded cell.\nThen C2, E2 and D3 are white cells, since shaded cells must never touch by a side.\nThen C1 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 5
    { hint: "No 2×2 block may be all white.",
      set: [[11,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 7
    { hint: "Suppose C1 is a white cell.\nThen C2 is a shaded cell, since no 2×2 block may be all white.\nThen C3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 9
    { hint: "Suppose G4 is a shaded cell.\nThen G3 is a white cell, since shaded cells must never touch by a side.\nThen F3 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a white cell.",
      set: [[27,2]] },
    // 10
    { hint: "No 2×2 block may be all white.",
      set: [[33,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 13
    { hint: "Suppose D4 is a shaded cell.\nThen D3, C4, E4 and D5 are white cells, since shaded cells must never touch by a side.\nThen D6 is a shaded cell, since no 2×2 block may be all white.\nThen C6 is a white cell, since shaded cells must never touch by a side.\nThen C3 is a shaded cell, since no 2×2 block may be all white.\nThen B3 is a white cell, since shaded cells must never touch by a side.\nThen F3 is a shaded cell, since no 2×2 block may be all white.\nThen G3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[24,2]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[15,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 19
    { hint: "No 2×2 block may be all white.",
      set: [[17,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 21
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[25,2]] },
    // 22
    { hint: "No 2×2 block may be all white.",
      set: [[19,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 24
    { hint: "No 2×2 block may be all white.",
      set: [[31,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 27
    { hint: "No 2×2 block may be all white.",
      set: [[46,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 29
    { hint: "Suppose G6 is a shaded cell.\nThen G7 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[41,2]] },
    // 30
    { hint: "No 2×2 block may be all white.",
      set: [[48,1]] },
    // 31
    { hint: "Suppose C4 is a white cell.\nThen B5 is a shaded cell, since no 2×2 block may be all white.\nThen A5 and B6 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[23,1]] },
    // 32
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 33
    { hint: "Suppose C6 is a shaded cell.\nThen B6 and C7 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[37,2]] },
    // 34
    { hint: "No 2×2 block may be all white.",
      set: [[44,1]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 36
    { hint: "Suppose A5 is a shaded cell.\nThen B5 is a white cell, since shaded cells must never touch by a side.\nThen B6 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[28,2]] },
    // 37
    { hint: "No 2×2 block may be all white.",
      set: [[29,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 39
    { hint: "No 2×2 block may be all white.",
      set: [[42,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

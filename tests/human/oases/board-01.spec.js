// Oases, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uLi4uLi4uLi4uLjAxLi4wMTAzLi4uLi4uMDMuLi4uLi4uLi4uMDIuLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D2 is a white cell.\nThen D3 is a shaded cell, since no 2×2 block may be all white.\nThen C3 and D4 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose D5 is a shaded cell.\nThen D4, C5 and E5 are white cells, since shaded cells must never touch by a side.\nThen E4 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[23,2]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[4,1]] },
    // 6
    { hint: "Suppose C1 is a shaded cell.\nThen B1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 7
    { hint: "Suppose A2 is a shaded cell.\nThen A1 and B2 are white cells, since shaded cells must never touch by a side.\nThen B1 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nThen A1 and B2 are white cells, since shaded cells must never touch by a side.\nThen B3 is a shaded cell, since no 2×2 block may be all white.\nThen C3 and B4 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[6,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 11
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 13
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 14
    { hint: "Suppose A4 is a white cell.\nThen B4 is a shaded cell, since no 2×2 block may be all white.\nThen B5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[15,1]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 16
    { hint: "Suppose E5 is a shaded cell.\nThen E4 is a white cell, since shaded cells must never touch by a side.\nThen D4 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[24,2]] },
    // 17
    { hint: "Suppose B5 is a shaded cell.\nThen C5 is a white cell, since shaded cells must never touch by a side.\nThen D4 is a shaded cell, since no 2×2 block may be all white.\nThen E4 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[21,2]] },
    // 18
    { hint: "No 2×2 block may be all white.",
      set: [[22,1]] },
    // 19
    { hint: "Suppose D4 is a shaded cell.\nThen E4 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[18,2]] },
    // 20
    { hint: "No 2×2 block may be all white.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

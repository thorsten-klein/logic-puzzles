// Oases, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uMDMuLi4uLi4uLi4uLi4uLjAyMDEuLi4uLi4uLi4uLi4wMy4uMDQwMy4uLi4uLjAzLi4wMjAyMDEuLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all white.",
      set: [[26,1]] },
    // 2
    { hint: "No 2×2 block may be all white.",
      set: [[22,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 4
    { hint: "No 2×2 block may be all white.",
      set: [[17,1]] },
    // 5
    { hint: "No 2×2 block may be all white.",
      set: [[23,2]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 7
    { hint: "Suppose D2 is a white cell.\nThen D3 is a shaded cell, since no 2×2 block may be all white.\nThen C3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 11
    { hint: "No 2×2 block may be all white.",
      set: [[14,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 13
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 14
    { hint: "No 2×2 block may be all white.",
      set: [[12,1]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 16
    { hint: "No 2×2 block may be all white.",
      set: [[24,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 18
    { hint: "Suppose B6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 19
    { hint: "Suppose B1 is a white cell.\nThen B2 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 22
    { hint: "Suppose E1 is a white cell.\nThen F1 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 24
    { hint: "Suppose D6 is a white cell.\nThen E6 is a shaded cell, since no 2×2 block may be all white.\nThen F6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 26
    { hint: "No 2×2 block may be all white.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

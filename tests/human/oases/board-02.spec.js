// Oases, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMTAzLi4uLi4uLi4uLjAyLi4uLi4uLi4uLjAzMDIwNC4uLi4uLjAxLi4uLi4uMDEuLi4uLi4uLi4uLi4uLi4uMDEuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all white.",
      set: [[6,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 3
    { hint: "No 2×2 block may be all white.",
      set: [[8,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 6
    { hint: "No 2×2 block may be all white.",
      set: [[18,1]] },
    // 7
    { hint: "No 2×2 block may be all white.",
      set: [[20,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 11
    { hint: "Suppose D1 is a shaded cell.\nThen E1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 12
    { hint: "Suppose B5 is a white cell.\nThen B6 is a shaded cell, since no 2×2 block may be all white.\nThen A6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 14
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 15
    { hint: "Suppose E6 is a shaded cell.\nThen E5, D6 and F6 are white cells, since shaded cells must never touch by a side.\nThen D5 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 16
    { hint: "Suppose F2 is a shaded cell.\nThen F1, E2 and F3 are white cells, since shaded cells must never touch by a side.\nThen E1 and E3 are shaded cells, since no 2×2 block may be all white.\nThen E4 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[11,2]] },
    // 17
    { hint: "Suppose E1 is a shaded cell.\nThen F1 and E2 are white cells, since shaded cells must never touch by a side.\nThen E3 is a shaded cell, since no 2×2 block may be all white.\nThen F3 and E4 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 18
    { hint: "No 2×2 block may be all white.",
      set: [[10,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 20
    { hint: "No 2×2 block may be all white.",
      set: [[22,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 22
    { hint: "Suppose D5 is a shaded cell.\nThen D6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 23
    { hint: "No 2×2 block may be all white.",
      set: [[33,1]] },
    // 24
    { hint: "Suppose F5 is a white cell.\nThen F6 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 26
    { hint: "Suppose F3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 27
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

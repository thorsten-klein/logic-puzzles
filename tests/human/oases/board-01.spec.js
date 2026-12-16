// Oases, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uMDMuLi4uMDIuLi4uLi4wMS4uLi4wMy4uLi4uLi4uLi4uLjAxLi4uLi4uLi4wMiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 3
    { hint: "Suppose C4 is a shaded cell.\nThen B4, D4 and C5 are white cells, since shaded cells must never touch by a side.\nThen D5 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[17,2]] },
    // 4
    { hint: "No 2×2 block may be all white.",
      set: [[18,1]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 6
    { hint: "Suppose C5 is a shaded cell.\nThen B5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[22,2]] },
    // 7
    { hint: "Suppose A4 is a shaded cell.\nThen A3, B4 and A5 are white cells, since shaded cells must never touch by a side.\nThen B5 and B3 are shaded cells, since no 2×2 block may be all white.\nThen B2 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 8
    { hint: "Suppose B3 is a shaded cell.\nThen B2, A3 and B4 are white cells, since shaded cells must never touch by a side.\nThen B5 is a shaded cell, since no 2×2 block may be all white.\nThen A5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[16,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 11
    { hint: "Suppose B1 is a shaded cell.\nThen A1 and B2 are white cells, since shaded cells must never touch by a side.\nThen A3 and C2 are shaded cells, since no 2×2 block may be all white.\nThen D2 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 12
    { hint: "Suppose B2 is a white cell.\nThen A1, C2 and A3 are shaded cells, since no 2×2 block may be all white.\nThen D2 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 14
    { hint: "No 2×2 block may be all white.",
      set: [[8,1]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 16
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 17
    { hint: "Suppose E1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 18
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 19
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

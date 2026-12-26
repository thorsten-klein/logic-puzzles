// Oases, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uMDEuLjAyMDIuLjA1Li4uLi4uLi4wMS4uLi4uLjAyLi4wMjAzLi4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D1 is a white cell.\nNow the 1 at C1 reaches more circles than that. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 3
    { hint: "No 2×2 block may be all white.",
      set: [[13,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 5
    { hint: "Suppose B2 is a shaded cell.\nNow the 5 at C2 can not reach that many circles. So B2 is a white cell.",
      set: [[6,2]] },
    // 6
    { hint: "No 2×2 block may be all white.",
      set: [[1,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 8
    { hint: "No 2×2 block may be all white.",
      set: [[11,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[10,2]] },
    // 10
    { hint: "Suppose E2 is a shaded cell.\nNow A1 and E1 can no longer connect. So E2 is a white cell.",
      set: [[9,2]] },
    // 11
    { hint: "Suppose A4 is a shaded cell.\nNow the 2 at A2 can not reach that many circles. So A4 is a white cell.",
      set: [[15,2]] },
    // 12
    { hint: "Suppose C4 is a white cell.\nNow the 1 at C3 reaches more circles than that. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 14
    { hint: "Suppose B5 is a shaded cell.\nNow the 2 at B4 can not reach that many circles. So B5 is a white cell.",
      set: [[21,2]] },
    // 15
    { hint: "No 2×2 block may be all white.",
      set: [[20,1]] },
    // 16
    { hint: "Suppose D5 is a shaded cell.\nNow the 2 at B4 can not reach that many circles. So D5 is a white cell.",
      set: [[23,2]] },
    // 17
    { hint: "No 2×2 block may be all white.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

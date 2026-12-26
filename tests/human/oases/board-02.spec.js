// Oases, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMS4uLi4uLi4uLi4uLi4uLi4wMjAzLi4uLi4uMDEuLi4uLi4wMi4uMDQuLi4uLi4uLi4uLi4uLjAzLi4wMS4uLi4uLjAxLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose C2 is a white cell.\nNow the 1 at C3 reaches more circles than that. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose D3 is a white cell.\nNow the 1 at C3 reaches more circles than that. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 7
    { hint: "Suppose D1 is a shaded cell.\nNow the 2 at D2 can not reach that many circles. So D1 is a white cell.",
      set: [[3,2]] },
    // 8
    { hint: "No 2×2 block may be all white.",
      set: [[4,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 10
    { hint: "Suppose B1 is a shaded cell.\nNow the 2 at D2 can not reach that many circles. So B1 is a white cell.",
      set: [[1,2]] },
    // 11
    { hint: "No 2×2 block may be all white.",
      set: [[6,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 13
    { hint: "Suppose F2 is a shaded cell.\nNow A1 and F1 can no longer connect. So F2 is a white cell.",
      set: [[11,2]] },
    // 14
    { hint: "No 2×2 block may be all white.",
      set: [[17,1]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 16
    { hint: "Suppose B3 is a white cell.\nNow the 1 at A1 reaches more circles than that. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 18
    { hint: "Suppose E4 is a shaded cell.\nNow A1 and A3 can no longer connect. So E4 is a white cell.",
      set: [[22,2]] },
    // 19
    { hint: "No 2×2 block may be all white.",
      set: [[27,1]] },
    // 20
    { hint: "No 2×2 block may be all white.",
      set: [[29,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 22
    { hint: "No 2×2 block may be all white.",
      set: [[25,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 27
    { hint: "Suppose C6 is a white cell.\nNow the 4 at C4 reaches more circles than that. So C6 is a shaded cell.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

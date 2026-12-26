// Oases, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMS4uLi4wNC4uMDQuLi4uLi4uLi4uMDQuLjA0Li4uLi4uLi4uLi4uLi4wNC4uLi4uLi4uLi4uLi4uLi4wMy4uMDUuLi4uLi4uLi4uLi4wNTAxLi4uLi4uLi4wMy4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all white.",
      set: [[33,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 4
    { hint: "Suppose F2 is a shaded cell.\nNow the 4 at F1 can not reach that many circles. So F2 is a white cell.",
      set: [[12,2]] },
    // 5
    { hint: "No 2×2 block may be all white.",
      set: [[4,1]] },
    // 6
    { hint: "No 2×2 block may be all white.",
      set: [[6,1]] },
    // 7
    { hint: "Suppose F3 is a shaded cell.\nNow the 4 at F1 can not reach that many circles. So F3 is a white cell.",
      set: [[19,2]] },
    // 8
    { hint: "No 2×2 block may be all white.",
      set: [[18,1]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[20,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 13
    { hint: "Suppose G6 is a white cell.\nNow the 1 at F6 reaches more circles than that. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 15
    { hint: "Suppose D4 is a shaded cell.\nNow the 4 at F1 can not reach that many circles. So D4 is a white cell.",
      set: [[24,2]] },
    // 16
    { hint: "No 2×2 block may be all white.",
      set: [[31,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 18
    { hint: "No 2×2 block may be all white.",
      set: [[46,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 20
    { hint: "Suppose C4 is a white cell.\nNow the 3 at C5 reaches more circles than that. So C4 is a shaded cell.",
      set: [[23,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 23
    { hint: "Suppose C6 is a shaded cell.\nNow the 5 at E6 can not reach that many circles. So C6 is a white cell.",
      set: [[37,2]] },
    // 24
    { hint: "No 2×2 block may be all white.",
      set: [[44,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 26
    { hint: "Suppose B6 is a shaded cell.\nNow the 5 at E6 can not reach that many circles. So B6 is a white cell.",
      set: [[36,2]] },
    // 27
    { hint: "No 2×2 block may be all white.",
      set: [[29,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 29
    { hint: "Suppose A6 is a shaded cell.\nNow the 3 at C5 can not reach that many circles. So A6 is a white cell.",
      set: [[35,2]] },
    // 30
    { hint: "No 2×2 block may be all white.",
      set: [[42,1]] },
    // 31
    { hint: "Suppose B3 is a white cell.\nNow the 4 at A4 reaches more circles than that. So B3 is a shaded cell.",
      set: [[15,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 34
    { hint: "Suppose A2 is a shaded cell.\nNow the 4 at A4 can not reach that many circles. So A2 is a white cell.",
      set: [[7,2]] },
    // 35
    { hint: "No 2×2 block may be all white.",
      set: [[1,1]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 37
    { hint: "Suppose C2 is a white cell.\nNow the 1 at A1 reaches more circles than that. So C2 is a shaded cell.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

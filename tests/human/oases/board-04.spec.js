// Oases, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLjA0Li4uLi4uMDEwMi4uMDIuLi4uLi4wMi4uMDIuLi4uMDQuLjA1Li4uLi4uLi4uLi4uLi4uLi4uLi4uLjA0MDUuLjA2Li4uLi4uLi4wMi4uLi4uLi4uMDQuLjAxMDIuLi4uLi4uLi4uLi4uLi4uLi4wNC4uLi4uLi4uMDQuLiIsInByZXNldCI6IjAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 2
    { hint: "No 2×2 block may be all white.",
      set: [[13,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 4
    { hint: "No 2×2 block may be all white.",
      set: [[0,1]] },
    // 5
    { hint: "No 2×2 block may be all white.",
      set: [[16,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 8
    { hint: "No 2×2 block may be all white.",
      set: [[20,1]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[21,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 12
    { hint: "No 2×2 block may be all white.",
      set: [[38,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 15
    { hint: "Suppose D1 is a shaded cell.\nNow the 4 at B1 can not reach that many circles. So D1 is a white cell.",
      set: [[3,2]] },
    // 16
    { hint: "No 2×2 block may be all white.",
      set: [[4,1]] },
    // 17
    { hint: "Suppose F4 is a shaded cell.\nNow the 4 at H4 can not reach that many circles. So F4 is a white cell.",
      set: [[29,2]] },
    // 18
    { hint: "No 2×2 block may be all white.",
      set: [[22,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 20
    { hint: "No 2×2 block may be all white.",
      set: [[36,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 22
    { hint: "Suppose H2 is a shaded cell.\nNow B1 and F1 can no longer connect. So H2 is a white cell.",
      set: [[15,2]] },
    // 23
    { hint: "No 2×2 block may be all white.",
      set: [[7,1]] },
    // 24
    { hint: "Suppose F6 is a white cell.\nNow the 1 at G6 reaches more circles than that. So F6 is a shaded cell.",
      set: [[45,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[53,2]] },
    // 26
    { hint: "Suppose D4 is a shaded cell.\nNow the 4 at H4 can not reach that many circles. So D4 is a white cell.",
      set: [[27,2]] },
    // 27
    { hint: "No 2×2 block may be all white.",
      set: [[26,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 29
    { hint: "No 2×2 block may be all white.",
      set: [[33,1]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 31
    { hint: "Suppose A6 is a shaded cell.\nNow the 5 at A5 can not reach that many circles. So A6 is a white cell.",
      set: [[40,2]] },
    // 32
    { hint: "Suppose D6 is a white cell.\nNow the 5 at D3 reaches more circles than that. So D6 is a shaded cell.",
      set: [[43,1]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[42,2]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[51,2]] },
    // 35
    { hint: "Suppose C7 is a shaded cell.\nNow the 5 at A5 can not reach that many circles. So C7 is a white cell.",
      set: [[50,2]] },
    // 36
    { hint: "No 2×2 block may be all white.",
      set: [[49,1]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 38
    { hint: "Suppose E7 is a shaded cell.\nNow B1 and E6 can no longer connect. So E7 is a white cell.",
      set: [[52,2]] },
    // 39
    { hint: "Suppose G7 is a white cell.\nNow the 1 at G6 reaches more circles than that. So G7 is a shaded cell.",
      set: [[54,1]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 41
    { hint: "Suppose F8 is a shaded cell.\nNow the 5 at A5 can not reach that many circles. So F8 is a white cell.",
      set: [[61,2]] },
    // 42
    { hint: "No 2×2 block may be all white.",
      set: [[60,1]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[59,2]] },
    // 44
    { hint: "No 2×2 block may be all white.",
      set: [[58,1]] },
    // 45
    { hint: "Suppose A8 is a shaded cell.\nNow B1 and B8 can no longer connect. So A8 is a white cell.",
      set: [[56,2]] },
    // 46
    { hint: "Suppose H8 is a white cell.\nNow the 2 at H6 reaches more circles than that. So H8 is a shaded cell.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

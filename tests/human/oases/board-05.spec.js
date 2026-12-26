// Oases, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('oases', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoib2FzZXMiLCJkIjp7InIiOjksImMiOjksImciOiIuLi4uLi4wMy4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjAzMDIuLi4uLi4uLi4uMDIwMy4uLi4wNC4uMDQuLjAyLi4uLi4uMDIuLjAzLi4uLi4uLi4uLjAyLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjAxMDMuLjAxLi4uLjA1Li4uLi4uLi4uLi4uLi4wMi4uMDMuLjAxLi4wMi4uMDIiLCJwcmVzZXQiOiIwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "No 2×2 block may be all white.",
      set: [[44,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[53,2]] },
    // 3
    { hint: "Suppose H3 is a white cell.\nNow the 3 at H2 reaches more circles than that. So H3 is a shaded cell.",
      set: [[25,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 5
    { hint: "Suppose G4 is a white cell.\nNow the 2 at I4 reaches more circles than that. So G4 is a shaded cell.",
      set: [[33,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 7
    { hint: "No 2×2 block may be all white.",
      set: [[22,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 10
    { hint: "No 2×2 block may be all white.",
      set: [[20,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[42,2]] },
    // 14
    { hint: "Suppose D2 is a white cell.\nNow the 2 at E4 reaches more circles than that. So D2 is a shaded cell.",
      set: [[12,1]] },
    // 15
    { hint: "Suppose G2 is a shaded cell.\nNow the 3 at G3 can not reach that many circles. So G2 is a white cell.",
      set: [[15,2]] },
    // 16
    { hint: "No 2×2 block may be all white.",
      set: [[14,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 18
    { hint: "Suppose E1 is a shaded cell.\nNow B1 and E2 can no longer connect. So E1 is a white cell.",
      set: [[4,2]] },
    // 19
    { hint: "Suppose G1 is a shaded cell.\nNow the 3 at H2 can not reach that many circles. So G1 is a white cell.",
      set: [[6,2]] },
    // 20
    { hint: "No 2×2 block may be all white.",
      set: [[7,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 22
    { hint: "Suppose C1 is a shaded cell.\nNow the 3 at D1 can not reach that many circles. So C1 is a white cell.",
      set: [[2,2]] },
    // 23
    { hint: "No 2×2 block may be all white.",
      set: [[10,1]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 25
    { hint: "Suppose A1 is a shaded cell.\nNow the 3 at D1 can not reach that many circles. So A1 is a white cell.",
      set: [[0,2]] },
    // 26
    { hint: "Suppose A3 is a shaded cell.\nNow the 3 at D1 can not reach that many circles. So A3 is a white cell.",
      set: [[18,2]] },
    // 27
    { hint: "No 2×2 block may be all white.",
      set: [[28,1]] },
    // 28
    { hint: "Suppose A5 is a shaded cell.\nNow the 4 at A4 can not reach that many circles. So A5 is a white cell.",
      set: [[36,2]] },
    // 29
    { hint: "Suppose F5 is a white cell.\nNow the 2 at F3 reaches more circles than that. So F5 is a shaded cell.",
      set: [[41,1]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 31
    { hint: "No 2×2 block may be all white.",
      set: [[39,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[50,2]] },
    // 35
    { hint: "No 2×2 block may be all white.",
      set: [[49,1]] },
    // 36
    { hint: "Suppose A6 is a shaded cell.\nNow the 4 at A4 can not reach that many circles. So A6 is a white cell.",
      set: [[45,2]] },
    // 37
    { hint: "No 2×2 block may be all white.",
      set: [[46,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 40
    { hint: "Suppose A7 is a shaded cell.\nNow the 4 at A4 can not reach that many circles. So A7 is a white cell.",
      set: [[54,2]] },
    // 41
    { hint: "No 2×2 block may be all white.",
      set: [[63,1]] },
    // 42
    { hint: "Suppose C7 is a shaded cell.\nNow the 4 at A4 can not reach that many circles. So C7 is a white cell.",
      set: [[56,2]] },
    // 43
    { hint: "No 2×2 block may be all white.",
      set: [[57,1]] },
    // 44
    { hint: "No 2×2 block may be all white.",
      set: [[65,1]] },
    // 45
    { hint: "No 2×2 block may be all white.",
      set: [[66,2]] },
    // 46
    { hint: "Suppose E8 is a white cell.\nNow the 1 at E7 reaches more circles than that. So E8 is a shaded cell.",
      set: [[67,1]] },
    // 47
    { hint: "Shaded cells must never touch by a side.",
      set: [[68,2]] },
    // 48
    { hint: "Suppose B9 is a shaded cell.\nNow A1 and A9 can no longer connect. So B9 is a white cell.",
      set: [[73,2]] },
    // 49
    { hint: "Suppose D9 is a shaded cell.\nNow A1 and D8 can no longer connect. So D9 is a white cell.",
      set: [[75,2]] },
    // 50
    { hint: "Suppose F9 is a white cell.\nNow the 1 at E9 reaches more circles than that. So F9 is a shaded cell.",
      set: [[77,1]] },
    // 51
    { hint: "Suppose G6 is a shaded cell.\nThen H6 and G7 are white cells, since shaded cells must never touch by a side.\nNow the 1 at H7 reaches more circles than that. So G6 is a white cell.",
      set: [[51,2]] },
    // 52
    { hint: "No 2×2 block may be all white.",
      set: [[52,1]] },
    // 53
    { hint: "No 2×2 block may be all white.",
      set: [[60,1]] },
    // 54
    { hint: "Shaded cells must never touch by a side.",
      set: [[69,2]] },
    // 55
    { hint: "Suppose I7 is a shaded cell.\nNow A1 and I6 can no longer connect. So I7 is a white cell.",
      set: [[62,2]] },
    // 56
    { hint: "Suppose H8 is a white cell.\nNow the 3 at F7 reaches more circles than that. So H8 is a shaded cell.",
      set: [[70,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

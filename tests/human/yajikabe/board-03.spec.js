// Yajikabe, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjcsImMiOjcsIm4iOiIuLC4sMTIsLiw0MSw0MSwuLC4sLiwuLDEzLC4sLiwuLDYzLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwzMCwuLC4sMjMsLiwuLC4sMTEsLiwwMSwuLC4sLiwuLC4sMjAsMzMsLiwuLC4ifX0',
  steps: [
    // 1
    { hint: "This 6 needs more shaded cells in its direction.",
      set: [[15,1],[16,1],[17,1],[18,1],[19,1],[20,1]] },
    // 2
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[33,1],[34,1]] },
    // 3
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[43,1]] },
    // 4
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[46,1],[47,1],[48,1]] },
    // 5
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 6
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[21,1]] },
    // 7
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[28,1]] },
    // 8
    { hint: "Suppose A6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[35,1]] },
    // 9
    { hint: "Suppose A7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a shaded cell.",
      set: [[42,1]] },
    // 10
    { hint: "Suppose C6 is a shaded cell.\nThen C5, C4 and C2 are white cells, since this 2 already sees its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[37,2]] },
    // 11
    { hint: "Suppose B2 is a white cell.\nThen B4 and B1 are shaded cells, since this 3 needs more shaded cells in its direction.\nThen C4 is a white cell, since no 2×2 block may be all shaded.\nThen A1 is a white cell, since this 1 already sees its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[8,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose A1 is a white cell.\nThen B1 is a shaded cell, since this 1 needs more shaded cells in its direction.\nThen B4 is a white cell, since this 3 already sees its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 14
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[1,2]] },
    // 15
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[22,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[23,2]] },
    // 17
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[30,1]] },
    // 18
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[7,1]] },
    // 19
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[24,1]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[25,2]] },
    // 21
    { hint: "This 4 needs more shaded cells in its direction.",
      set: [[11,1],[39,1]] },
    // 22
    { hint: "No 2×2 block may be all shaded.",
      set: [[12,2]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[40,2]] },
    // 24
    { hint: "This 4 needs more shaded cells in its direction.",
      set: [[26,1]] },
    // 25
    { hint: "No 2×2 block may be all shaded.",
      set: [[27,2]] },
    // 26
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[13,2]] },
    // 27
    { hint: "Suppose G1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 28
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[31,1]] },
    // 29
    { hint: "Suppose G6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

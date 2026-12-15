// Yajikabe, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjgsImMiOjgsIm4iOiIuLC4sLiwuLDIzLC4sLiw0MiwuLC4sMjIsLiwuLC4sMDMsLiwzMSwuLC4sMTAsLiwzMSwuLC4sMTAsMzEsLiwuLC4sLiwuLDEwLC4sLiwuLDIxLC4sLiwzMiwyMSwuLC4sLiwzMiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDAzLC4sMzIsLiJ9fQ',
  steps: [
    // 1
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[5,1],[6,1]] },
    // 2
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[9,1],[8,1]] },
    // 3
    { hint: "This 0 already sees its 0 shaded cells.",
      set: [[15,2]] },
    // 4
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[0,2]] },
    // 5
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[23,1]] },
    // 6
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[51,1],[59,1]] },
    // 7
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[42,1],[41,1],[40,1]] },
    // 8
    { hint: "This 0 already sees its 0 shaded cells.",
      set: [[61,2],[63,2]] },
    // 9
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[47,1],[55,1]] },
    // 10
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[12,1]] },
    // 11
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[13,1]] },
    // 12
    { hint: "Suppose G3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a shaded cell.",
      set: [[22,1]] },
    // 13
    { hint: "Suppose G4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a shaded cell.",
      set: [[30,1]] },
    // 14
    { hint: "Suppose B1 is a white cell.\nThen D1 and C1 are shaded cells, since this 4 needs more shaded cells in its direction.\nThen D2 is a white cell, since this 1 already sees its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 15
    { hint: "Suppose C1 is a white cell.\nThen D1 is a shaded cell, since this 4 needs more shaded cells in its direction.\nThen D2 is a white cell, since this 1 already sees its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 16
    { hint: "This 4 already sees its 4 shaded cells.",
      set: [[3,2]] },
    // 17
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[11,1]] },
    // 18
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[17,1]] },
    // 19
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[18,1]] },
    // 20
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[20,1]] },
    // 21
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[26,1]] },
    // 22
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[28,1]] },
    // 23
    { hint: "Suppose F4 is a white cell.\nThen F5, F6 and F7 are shaded cells, since this 3 needs more shaded cells in its direction.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[29,1]] },
    // 24
    { hint: "Suppose B5 is a shaded cell.\nThen A5 and C5 are white cells, since no 2×2 block may be all shaded.\nThen A7 and A8 are shaded cells, since this 3 needs more shaded cells in its direction.\nThen F5 and E5 are shaded cells, since this 3 needs more shaded cells in its direction.\nNow a rule is broken at E4, F4, E5 and F5: No 2×2 block may be all shaded.\nThat is not possible, so B5 must be a white cell.",
      set: [[33,2]] },
    // 25
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[49,1],[57,1]] },
    // 26
    { hint: "No 2×2 block may be all shaded.",
      set: [[48,2]] },
    // 27
    { hint: "No 2×2 block may be all shaded.",
      set: [[50,2]] },
    // 28
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[32,1],[56,1]] },
    // 29
    { hint: "This 3 already sees its 3 shaded cells.",
      set: [[58,2]] },
    // 30
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[27,1]] },
    // 31
    { hint: "Suppose E7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a shaded cell.",
      set: [[52,1]] },
    // 32
    { hint: "Suppose C5 is a white cell.\nThen F5 and E5 are shaded cells, since this 3 needs more shaded cells in its direction.\nNow a rule is broken at E4, F4, E5 and F5: No 2×2 block may be all shaded.\nThat is not possible, so C5 must be a shaded cell.",
      set: [[34,1]] },
    // 33
    { hint: "Suppose F6 is a white cell.\nThen F5 and F7 are shaded cells, since this 3 needs more shaded cells in its direction.\nThen E5 is a white cell, since this 3 already sees its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[45,1]] },
    // 34
    { hint: "Suppose E5 is a shaded cell.\nThen F5 is a white cell, since no 2×2 block may be all shaded.\nThen F7 is a shaded cell, since this 3 needs more shaded cells in its direction.\nThen E6 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[36,2]] },
    // 35
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[37,1]] },
    // 36
    { hint: "This 3 already sees its 3 shaded cells.",
      set: [[53,2]] },
    // 37
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[44,1]] },
    // 38
    { hint: "Suppose G6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

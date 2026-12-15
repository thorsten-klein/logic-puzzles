// Yajikabe, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjksImMiOjksIm4iOiIuLC4sMzEsLiw2MSwuLC4sLiwzMiwuLDYzLC4sLiw0MywuLC4sLiwuLDUzLC4sLiwuLC4sLiwxMCwxMywuLC4sLiwuLDMzLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sMjEsNDMsLiwuLC4sLiwuLC4sLiwuLC4sLiwwMSw1MCwuLC4sNDAsLiwuLC4sNjMsLiwuLC4sLiwuLC4sLiwwMCwuLC4sLiwuLC4sMTMsLiw0MCJ9fQ',
  steps: [
    // 1
    { hint: "This 6 needs more shaded cells in its direction.",
      set: [[11,1],[12,1],[14,1],[15,1],[16,1],[17,1]] },
    // 2
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[6,2]] },
    // 3
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[26,1]] },
    // 4
    { hint: "This 0 already sees its 0 shaded cells.",
      set: [[65,2],[74,2]] },
    // 5
    { hint: "This 5 needs more shaded cells in its direction.",
      set: [[48,1],[39,1],[21,1],[3,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 7
    { hint: "This 5 needs more shaded cells in its direction.",
      set: [[19,1],[22,1],[23,1]] },
    // 8
    { hint: "This 4 needs more shaded cells in its direction.",
      set: [[51,1],[42,1],[33,1]] },
    // 9
    { hint: "This 6 needs more shaded cells in its direction.",
      set: [[66,1],[67,1],[68,1],[69,1],[70,1],[71,1]] },
    // 10
    { hint: "This 0 already sees its 0 shaded cells.",
      set: [[63,2],[54,2],[36,2],[27,2],[9,2],[0,2]] },
    // 11
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[79,1]] },
    // 12
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 13
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[7,1],[5,1]] },
    // 14
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[28,1]] },
    // 15
    { hint: "Suppose B9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B9 must be a white cell.",
      set: [[73,2]] },
    // 16
    { hint: "Suppose C4 is a white cell.\nThen C5 and C6 are shaded cells, since this 3 needs more shaded cells in its direction.\nNow a rule is broken at C5, D5, C6 and D6: No 2×2 block may be all shaded.\nThat is not possible, so C4 must be a shaded cell.",
      set: [[29,1]] },
    // 17
    { hint: "Suppose I4 is a shaded cell.\nThen I7 and I6 are white cells, since this 4 already sees its 4 shaded cells.\nNow a rule is broken at I5: This 2 already sees its 2 shaded cells.\nThat is not possible, so I4 must be a white cell.",
      set: [[35,2]] },
    // 18
    { hint: "Suppose H4 is a white cell.\nThen E4 and F4 are shaded cells, since this 3 needs more shaded cells in its direction.\nNow a rule is broken at E3, F3, E4 and F4: No 2×2 block may be all shaded.\nThat is not possible, so H4 must be a shaded cell.",
      set: [[34,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[43,2]] },
    // 20
    { hint: "Suppose E7 is a white cell.\nThen E4, E5, E6 and E9 are shaded cells, since this 6 needs more shaded cells in its direction.\nThen F4 is a white cell, since this 3 already sees its 3 shaded cells.\nNow a rule is broken at D5, E5, D6 and E6: No 2×2 block may be all shaded.\nThat is not possible, so E7 must be a shaded cell.",
      set: [[58,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[59,2]] },
    // 22
    { hint: "Suppose E9 is a white cell.\nThen E4, E5 and E6 are shaded cells, since this 6 needs more shaded cells in its direction.\nThen F4 is a white cell, since this 3 already sees its 3 shaded cells.\nNow a rule is broken at D5, E5, D6 and E6: No 2×2 block may be all shaded.\nThat is not possible, so E9 must be a shaded cell.",
      set: [[76,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[75,2]] },
    // 24
    { hint: "No 2×2 block may be all shaded.",
      set: [[77,2]] },
    // 25
    { hint: "Suppose E5 is a white cell.\nThen E4 and E6 are shaded cells, since this 6 needs more shaded cells in its direction.\nThen F4 is a white cell, since this 3 already sees its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[40,1]] },
    // 26
    { hint: "No 2×2 block may be all shaded.",
      set: [[49,2]] },
    // 27
    { hint: "This 6 needs more shaded cells in its direction.",
      set: [[31,1]] },
    // 28
    { hint: "No 2×2 block may be all shaded.",
      set: [[32,2]] },
    // 29
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[41,1]] },
    // 30
    { hint: "No 2×2 block may be all shaded.",
      set: [[50,2]] },
    // 31
    { hint: "Suppose H6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a shaded cell.",
      set: [[52,1]] },
    // 32
    { hint: "Suppose I6 is a white cell.\nThen I7 is a shaded cell, since this 2 needs more shaded cells in its direction.\nThen H7 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I6 must be a shaded cell.",
      set: [[53,1]] },
    // 33
    { hint: "This 2 already sees its 2 shaded cells.",
      set: [[62,2]] },
    // 34
    { hint: "This 4 already sees its 4 shaded cells.",
      set: [[46,2],[47,2]] },
    // 35
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[38,1]] },
    // 36
    { hint: "No 2×2 block may be all shaded.",
      set: [[37,2]] },
    // 37
    { hint: "Suppose B7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[55,2]] },
    // 38
    { hint: "Suppose H7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a shaded cell.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

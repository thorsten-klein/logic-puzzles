// Yajikabe, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjYsImMiOjYsIm4iOiI0MywuLC4sLiwuLC4sLiwuLC4sLiwuLDIxLC4sLiwuLC4sLiwuLC4sLiwxMywxMCwuLDIyLDEwLC4sLiwuLDIyLDExLC4sMzAsLiwuLC4sLiJ9fQ',
  steps: [
    // 1
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[17,1],[35,1]] },
    // 2
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[22,1]] },
    // 3
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 4
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 5
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 6
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 7
    { hint: "Suppose C5 is a white cell.\nThen D5 and B5 are shaded cells, since this 2 needs more shaded cells in its direction.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 8
    { hint: "Suppose B5 is a white cell.\nThen D5 is a shaded cell, since this 2 needs more shaded cells in its direction.\nThen C6 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 9
    { hint: "This 2 already sees its 2 shaded cells.",
      set: [[27,2]] },
    // 10
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 11
    { hint: "Suppose A4 is a shaded cell.\nThen B4 is a white cell, since this 2 already sees its 2 shaded cells.\nThen A3 and A2 are white cells, since this 1 already sees its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 12
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[19,1]] },
    // 13
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 14
    { hint: "This 3 already sees its 3 shaded cells.",
      set: [[7,2],[1,2]] },
    // 15
    { hint: "This 4 needs more shaded cells in its direction.",
      set: [[2,1],[3,1],[4,1],[5,1]] },
    // 16
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[15,2],[9,2]] },
    // 17
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 18
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 19
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 20
    { hint: "Suppose A2 is a shaded cell.\nThen A3 is a white cell, since this 1 already sees its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 21
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Yajikabe, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjUsImMiOjUsIm4iOiIxMSwuLC4sMDMsLiwwMCwuLC4sLiwuLC4sMTMsLiwuLC4sLiwuLC4sLiwuLDIzLDMwLC4sLiwxMCJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already sees its 0 shaded cells.",
      set: [[4,2]] },
    // 2
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[22,1],[23,1]] },
    // 3
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[16,1],[6,1],[1,1]] },
    // 4
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[7,1]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[2,2]] },
    // 6
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[18,2]] },
    // 8
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 9
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[13,2],[14,2]] },
    // 10
    { hint: "Suppose E2 is a white cell.\nThen E4 is a shaded cell, since this 1 needs more shaded cells in its direction.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[9,1]] },
    // 11
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[19,2]] },
    // 12
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
    // 13
    { hint: "Suppose A3 is a shaded cell.\nThen A4 is a white cell, since this 1 already sees its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 14
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

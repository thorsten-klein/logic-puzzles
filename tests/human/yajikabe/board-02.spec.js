// Yajikabe, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjYsImMiOjYsIm4iOiIyMSwzMSwxMywuLDIxLC4sLiwwMiwuLC4sMDMsLiwuLC4sLiwxMSwuLDIxLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sMDIsLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already sees its 0 shaded cells.",
      set: [[6,2]] },
    // 2
    { hint: "This 0 already sees its 0 shaded cells.",
      set: [[11,2]] },
    // 3
    { hint: "This 0 already sees its 0 shaded cells.",
      set: [[33,2],[32,2],[31,2],[30,2]] },
    // 4
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[13,1],[19,1],[25,1]] },
    // 5
    { hint: "Suppose F1 is a shaded cell.\nNow F1 and B3 can no longer connect. So F1 is a white cell.",
      set: [[5,2]] },
    // 6
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[3,1]] },
    // 7
    { hint: "Suppose C2 is a white cell.\nNow D1 and B3 can no longer connect. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 8
    { hint: "Suppose D2 is a white cell.\nNow D1 and C2 can no longer connect. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 9
    { hint: "Suppose C3 is a white cell.\nNow D1 and B3 can no longer connect. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 11
    { hint: "Suppose A3 is a white cell.\nThen A4 and A5 are shaded cells, since this 2 needs more shaded cells in its direction.\nNow a rule is broken at A4, B4, A5 and B5: No 2×2 block may be all shaded. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[18,2]] },
    // 13
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[24,1]] },
    // 14
    { hint: "Suppose D4 is a shaded cell.\nThen D5 is a white cell, since this 1 already sees its 1 shaded cells.\nNow D1 and D4 can no longer connect. So D4 is a white cell.",
      set: [[21,2]] },
    // 15
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[27,1]] },
    // 16
    { hint: "Suppose C5 is a white cell.\nNow D1 and D5 can no longer connect. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 17
    { hint: "Suppose E4 is a white cell.\nThen E3 and E5 are shaded cells, since this 2 needs more shaded cells in its direction.\nNow D1 and E3 can no longer connect. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 18
    { hint: "Suppose E5 is a white cell.\nNow D1 and E4 can no longer connect. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 19
    { hint: "This 2 already sees its 2 shaded cells.",
      set: [[16,2]] },
    // 20
    { hint: "Suppose F5 is a white cell.\nThen F4 and F6 are shaded cells, since this 2 needs more shaded cells in its direction.\nNow D1 and F6 can no longer connect. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[23,2]] },
    // 22
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

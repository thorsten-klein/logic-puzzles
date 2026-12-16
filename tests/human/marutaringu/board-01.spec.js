// Marutaringu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMDAwMDAwNDA0MDAwMDAwMDQwNDAwMDAwMDAzMDMwMTAxMDEwMzAzMDEwMTAxMDIwMiIsIm4iOiItMSwtMSwtMSwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D5 is a white cell.\nThen E5 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 2
    { hint: "Suppose C5 is a white cell.\nThen D4 and E5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 3
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 4
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[16,2]] },
    // 5
    { hint: "Suppose A5 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 6
    { hint: "Suppose B5 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so B5 must be a white cell.",
      set: [[21,2]] },
    // 7
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[17,1]] },
    // 8
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[18,2]] },
    // 9
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[12,1]] },
    // 10
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[24,1]] },
    // 11
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[19,1]] },
    // 12
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 14
    { hint: "Suppose A1 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 15
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 16
    { hint: "Suppose A2 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 17
    { hint: "Suppose A3 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 18
    { hint: "Suppose B3 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 19
    { hint: "Suppose C2 is a white cell.\nThen D3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen D2 and E2 are white cells, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[7,1]] },
    // 20
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[13,2]] },
    // 21
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[9,1]] },
    // 22
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 23
    { hint: "Suppose C1 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 24
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

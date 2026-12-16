// Stitches, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjQsImciOiIwMTAwMDIwMjAxMDAwMDAyMDEwMTAwMDAwMDAwMDAwMCIsInIiOiItMSwyLC0xLC0xIiwiYyI6IjIsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose A2–B2 is a stitch.\nThen A1–B1, B2–B3, A3–A4, B3–C3 and B3–B4 are crosses, since these two rooms already have their stitch.\nNow a rule is broken at A1–B1, A2–B2 and A3–A4: Column 1 needs 2 stitch ends.\nThat is not possible, so A2–B2 must be a cross.",
      set: [[3,2]] },
    // 2
    { hint: "Column 1 needs 2 stitch ends.",
      set: [[7,1]] },
    // 3
    { hint: "These two rooms already have their stitch.",
      set: [[0,2],[4,2],[8,2],[9,2]] },
    // 4
    { hint: "Suppose C2–D2 is a cross.\nThen C1–C2 and D2–D3 are stitches, since row 2 needs 2 stitch ends.\nNow a rule is broken at B1–C1, C1–C2, C2–D2 and D2–D3: These two rooms already have their stitch.\nThat is not possible, so C2–D2 must be a stitch.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Stitches, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjUsImciOiIwMzAzMDMwMDAwMDMwMTAxMDAwMDAxMDEwNDA0MDQwNDA0MDQwMjA0MDQwNDA0MDIwMiIsInIiOiItMSwtMSwyLDEsLTEiLCJjIjoiLTEsMiwtMSwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[1,1]] },
    // 2
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[5,1]] },
    // 3
    { hint: "A cell holds at most one stitch end.",
      set: [[2,2]] },
    // 4
    { hint: "A cell holds at most one stitch end.",
      set: [[6,2]] },
    // 5
    { hint: "A cell holds at most one stitch end.",
      set: [[7,2]] },
    // 6
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[8,1]] },
    // 7
    { hint: "Row 3 needs 2 stitch ends.",
      set: [[10,2]] },
    // 8
    { hint: "Row 4 needs 1 stitch ends.",
      set: [[13,2],[14,2]] },
    // 9
    { hint: "Suppose A2–B2 is a stitch.\nThen B1–B2 and A2–A3 are crosses, since these two rooms already have their stitch.\nNow a rule is broken at B1–B2, A2–B2, B3–C3 and B3–B4: Column 2 needs 2 stitch ends.\nThat is not possible, so A2–B2 must be a cross.",
      set: [[3,2]] },
    // 10
    { hint: "Suppose B1–B2 is a cross.\nThen A2–A3 is a stitch, since these two rooms need one stitch, and only this place is left.\nThen A3–A4 is a cross, since a cell holds at most one stitch end.\nThen B3–B4 is a stitch, since column 2 needs 2 stitch ends.\nNow a rule is broken at A2–A3, C2–C3, D2–D3, E2–E3, A3–A4, B3–C3, B3–B4 and D3–D4: Row 3 needs 2 stitch ends.\nThat is not possible, so B1–B2 must be a stitch.",
      set: [[0,1]] },
    // 11
    { hint: "These two rooms already have their stitch.",
      set: [[4,2]] },
    // 12
    { hint: "Column 2 needs 2 stitch ends.",
      set: [[11,2]] },
    // 13
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[9,1]] },
    // 14
    { hint: "Row 3 needs 2 stitch ends.",
      set: [[12,2]] },
    // 15
    { hint: "Row 4 needs 1 stitch ends.",
      set: [[15,2]] },
    // 16
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

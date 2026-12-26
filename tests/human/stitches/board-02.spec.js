// Stitches, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjUsImciOiIwNDAzMDMwMTAxMDQwMzAzMDAwMTA0MDMwMzAwMDAwMzAzMDAwMDAwMDAwMDAwMDAwMiIsInIiOiItMSwyLDEsLTEsMiIsImMiOiItMSwtMSwzLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[1,1]] },
    // 2
    { hint: "A cell holds at most one stitch end.",
      set: [[2,2]] },
    // 3
    { hint: "Row 3 needs 1 stitch ends.",
      set: [[7,2],[9,2]] },
    // 4
    { hint: "Suppose A2–B2 is a stitch.\nThen C2–D2, D2–E2 and E2–E3 are crosses, since row 2 needs 2 stitch ends.\nNow a rule is broken at D1–D2, D2–E2 and E2–E3: These two rooms need one stitch, and only this place is left. So A2–B2 is a cross.",
      set: [[3,2]] },
    // 5
    { hint: "Suppose C2–D2 is a stitch.\nThen C3–C4, A4–A5, B4–C4 and B4–B5 are crosses, since these two rooms already have their stitch.\nNow a rule is broken at C1–D1, C2–D2, C3–D3, C3–C4 and B4–C4: Column 3 needs 3 stitch ends. So C2–D2 is a cross.",
      set: [[4,2]] },
    // 6
    { hint: "Row 2 needs 2 stitch ends.",
      set: [[5,1]] },
    // 7
    { hint: "These two rooms already have their stitch.",
      set: [[6,2]] },
    // 8
    { hint: "Column 3 needs 3 stitch ends.",
      set: [[10,1]] },
    // 9
    { hint: "These two rooms already have their stitch.",
      set: [[11,2],[12,2],[13,2]] },
    // 10
    { hint: "Row 3 needs 1 stitch ends.",
      set: [[8,2]] },
    // 11
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[0,1]] },
    // 12
    { hint: "Row 5 needs 2 stitch ends.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

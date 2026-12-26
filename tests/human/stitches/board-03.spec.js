// Stitches, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjYsImciOiIwNjA0MDQwNDAxMDEwNjA0MDQwNDAxMDEwMDAwMDQwNTA1MDEwMDAwMDUwNTA1MDUwMjAyMDMwNTA1MDUwMjAyMDMwMzA1MDUiLCJyIjoiLTEsNCwtMSwtMSw0LC0xIiwiYyI6Ii0xLC0xLC0xLC0xLC0xLDIifX0',
  steps: [
    // 1
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[3,1]] },
    // 2
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[14,1]] },
    // 3
    { hint: "A cell holds at most one stitch end.",
      set: [[2,2]] },
    // 4
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[0,1]] },
    // 5
    { hint: "A cell holds at most one stitch end.",
      set: [[15,2]] },
    // 6
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[13,1]] },
    // 7
    { hint: "A cell holds at most one stitch end.",
      set: [[10,2],[16,2]] },
    // 8
    { hint: "Column 6 needs 2 stitch ends.",
      set: [[12,1]] },
    // 9
    { hint: "These two rooms already have their stitch.",
      set: [[7,2],[11,2]] },
    // 10
    { hint: "Row 2 needs 4 stitch ends.",
      set: [[5,1]] },
    // 11
    { hint: "These two rooms already have their stitch.",
      set: [[1,2]] },
    // 12
    { hint: "A cell holds at most one stitch end.",
      set: [[6,2]] },
    // 13
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[9,1]] },
    // 14
    { hint: "A cell holds at most one stitch end.",
      set: [[8,2]] },
    // 15
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[4,1]] },
    // 16
    { hint: "Suppose B5–C5 is a cross.\nThen C5–D5 and D5–D6 are stitches, since row 5 needs 4 stitch ends.\nNow a rule is broken at C5–D5 and D5–D6: These two rooms already have their stitch. So B5–C5 is a stitch.",
      set: [[17,1]] },
    // 17
    { hint: "These two rooms already have their stitch.",
      set: [[20,2]] },
    // 18
    { hint: "A cell holds at most one stitch end.",
      set: [[18,2]] },
    // 19
    { hint: "Row 5 needs 4 stitch ends.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Stitches, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjQsImciOiIwMjAwMDAwMDAyMDIwMDAwMDIwMjAwMDEwMjAyMDIwMSIsInIiOiItMSwtMSwtMSwtMSIsImMiOiIwLC0xLDIsMiJ9fQ',
  steps: [
    // 1
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[7,1]] },
    // 2
    { hint: "A cell holds at most one stitch end.",
      set: [[6,2]] },
    // 3
    { hint: "Column 1 needs 0 stitch ends.",
      set: [[0,2]] },
    // 4
    { hint: "Column 4 needs 2 stitch ends.",
      set: [[3,2]] },
    // 5
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[5,1]] },
    // 6
    { hint: "A cell holds at most one stitch end.",
      set: [[4,2]] },
    // 7
    { hint: "Column 3 needs 2 stitch ends.",
      set: [[2,2]] },
    // 8
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

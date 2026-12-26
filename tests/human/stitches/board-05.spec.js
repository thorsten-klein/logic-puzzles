// Stitches, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stitches', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3RpdGNoZXMiLCJkIjp7Im4iOjgsImciOiIwMTA0MDQwODA4MDIwMjAyMDEwNDA0MDgwODAyMDIwMjA3MDcwNzA1MDUwNTAyMDIwNzA5MDkwNTA1MGIwMjAyMDkwOTA5MDUwNTBiMGIwMzBjMGMwYzBiMGIwYjAzMDMwYzBjMDYwMDAwMDAwMzAzMDYwNjA2MDAwMDBhMGEwYSIsInIiOiItMSw0LC0xLDUsLTEsNSwtMSw0IiwiYyI6Ii0xLDgsLTEsLTEsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[4,1]] },
    // 2
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[13,1]] },
    // 3
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[23,1]] },
    // 4
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[33,1]] },
    // 5
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[43,1]] },
    // 6
    { hint: "A cell holds at most one stitch end.",
      set: [[3,2]] },
    // 7
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[0,1]] },
    // 8
    { hint: "A cell holds at most one stitch end.",
      set: [[7,2],[14,2]] },
    // 9
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[5,1]] },
    // 10
    { hint: "A cell holds at most one stitch end.",
      set: [[12,2]] },
    // 11
    { hint: "A cell holds at most one stitch end.",
      set: [[8,2]] },
    // 12
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[10,1]] },
    // 13
    { hint: "A cell holds at most one stitch end.",
      set: [[9,2]] },
    // 14
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[2,1]] },
    // 15
    { hint: "A cell holds at most one stitch end.",
      set: [[31,2]] },
    // 16
    { hint: "A cell holds at most one stitch end.",
      set: [[27,2],[34,2]] },
    // 17
    { hint: "A cell holds at most one stitch end.",
      set: [[28,2],[35,2]] },
    // 18
    { hint: "A cell holds at most one stitch end.",
      set: [[38,2],[44,2]] },
    // 19
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[36,1]] },
    // 20
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[48,1]] },
    // 21
    { hint: "A cell holds at most one stitch end.",
      set: [[30,2]] },
    // 22
    { hint: "A cell holds at most one stitch end.",
      set: [[45,2]] },
    // 23
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[46,1]] },
    // 24
    { hint: "Row 2 needs 4 stitch ends.",
      set: [[6,2]] },
    // 25
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[1,1]] },
    // 26
    { hint: "Row 2 needs 4 stitch ends.",
      set: [[11,1]] },
    // 27
    { hint: "These two rooms already have their stitch.",
      set: [[15,2]] },
    // 28
    { hint: "A cell holds at most one stitch end.",
      set: [[16,2]] },
    // 29
    { hint: "Column 2 needs 8 stitch ends.",
      set: [[25,1],[41,1]] },
    // 30
    { hint: "These two rooms already have their stitch.",
      set: [[24,2]] },
    // 31
    { hint: "These two rooms already have their stitch.",
      set: [[39,2],[40,2]] },
    // 32
    { hint: "Column 2 needs 8 stitch ends.",
      set: [[17,1]] },
    // 33
    { hint: "These two rooms already have their stitch.",
      set: [[18,2]] },
    // 34
    { hint: "Row 6 needs 5 stitch ends.",
      set: [[37,2]] },
    // 35
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[32,1]] },
    // 36
    { hint: "A cell holds at most one stitch end.",
      set: [[22,2]] },
    // 37
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[21,1]] },
    // 38
    { hint: "A cell holds at most one stitch end.",
      set: [[20,2]] },
    // 39
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[29,1]] },
    // 40
    { hint: "Row 4 needs 5 stitch ends.",
      set: [[19,2]] },
    // 41
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[26,1]] },
    // 42
    { hint: "Row 8 needs 4 stitch ends.",
      set: [[47,2]] },
    // 43
    { hint: "These two rooms need one stitch, and only this place is left.",
      set: [[42,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

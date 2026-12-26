// Country Road, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDIwMjA4MDgwMDAwMDEwMTAyMDcwNzAzMDMwMzAzMDEwMjA3MDcwMzAzMDMwMzAyMDIwMjA2MDYwNjAzMDMwMjAyMDUwNTA1MDYwMzAzMDIwMjA1MDUwNDA0MDQwMzAyMDIwMjAyMDIwMjA0MDMwMjAyMDIwMjAyMDIwMjAyMDIiLCJuIjoiLTEsLTEsMywzLC0xLC0xLC0xLC0xLC0xIiwicHJlc2V0IjoiMDAwMDAwMTAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 3
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[1,2],[7,2],[14,2],[20,2],[22,2],[27,2],[28,2],[35,2],[41,2],[46,2],[48,2],[57,2],[73,2],[81,2],[97,2],[98,2],[99,2],[100,2],[109,2],[110,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[95,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 20
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[2,1],[58,1]] },
    // 21
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[8,1],[65,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[66,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 24
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[29,1],[89,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 26
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[47,1],[102,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 28
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[16,2],[25,2],[32,2],[40,2],[59,2],[60,2],[61,2],[62,2],[75,2],[76,2],[93,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[86,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[90,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 39
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[91,2],[92,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 41
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[31,1],[84,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 43
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[82,2],[83,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

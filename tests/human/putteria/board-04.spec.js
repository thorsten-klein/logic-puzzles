// Putteria, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDAwMDcwYzBjMDMwMzAzMDAwMDBiMGIwYzAzMDgwODAwMGYwZjBmMGMwZzA4MDgwaDBoMDIwOTBnMGcwODA4MDIwMjAyMGQwMTBnMGcwODA2MDIwNDBkMGQwZDBlMGUwNDA0MDQwYTBhMGQwNTA1MDQwNDA0MGEwYTBhMGEwNSIsIngiOiIxMDAwMTExMTEwMDAwMDAxMDAwMDAwMTEwMTAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMTEwMTAwMDEwMTExMTAwIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[36,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[13,1]] },
    // 3
    { hint: "This region needs its number, and only this cell is left.",
      set: [[40,1]] },
    // 4
    { hint: "This region needs its number, and only this cell is left.",
      set: [[2,1]] },
    // 5
    { hint: "This region needs its number, and only this cell is left.",
      set: [[27,1]] },
    // 6
    { hint: "This region needs its number, and only this cell is left.",
      set: [[24,1]] },
    // 7
    { hint: "Numbers never touch by a side.",
      set: [[1,2]] },
    // 8
    { hint: "Numbers never touch by a side.",
      set: [[3,2]] },
    // 9
    { hint: "Numbers never touch by a side.",
      set: [[10,2]] },
    // 10
    { hint: "This region needs its number, and only this cell is left.",
      set: [[11,1]] },
    // 11
    { hint: "Numbers never touch by a side.",
      set: [[12,2]] },
    // 12
    { hint: "This region needs its number, and only this cell is left.",
      set: [[20,1]] },
    // 13
    { hint: "Numbers never touch by a side.",
      set: [[19,2]] },
    // 14
    { hint: "Numbers never touch by a side.",
      set: [[14,2]] },
    // 15
    { hint: "Numbers never touch by a side.",
      set: [[21,2]] },
    // 16
    { hint: "Numbers never touch by a side.",
      set: [[16,2]] },
    // 17
    { hint: "This region needs its number, and only this cell is left.",
      set: [[9,1]] },
    // 18
    { hint: "Numbers never touch by a side.",
      set: [[17,2]] },
    // 19
    { hint: "This region needs its number, and only this cell is left.",
      set: [[18,1]] },
    // 20
    { hint: "Numbers never touch by a side.",
      set: [[26,2]] },
    // 21
    { hint: "Numbers never touch by a side.",
      set: [[28,2]] },
    // 22
    { hint: "Numbers never touch by a side.",
      set: [[32,2]] },
    // 23
    { hint: "Numbers never touch by a side.",
      set: [[35,2]] },
    // 24
    { hint: "Numbers never touch by a side.",
      set: [[37,2]] },
    // 25
    { hint: "Numbers never touch by a side.",
      set: [[44,2]] },
    // 26
    { hint: "Numbers never touch by a side.",
      set: [[41,2]] },
    // 27
    { hint: "Numbers never touch by a side.",
      set: [[48,2]] },
    // 28
    { hint: "Column 2 already has a 5.",
      set: [[33,2]] },
    // 29
    { hint: "This region needs its number, and only this cell is left.",
      set: [[34,1]] },
    // 30
    { hint: "Numbers never touch by a side.",
      set: [[42,2]] },
    // 31
    { hint: "This region needs its number, and only this cell is left.",
      set: [[57,1]] },
    // 32
    { hint: "Row 5 already has a 5.",
      set: [[38,2]] },
    // 33
    { hint: "This region needs its number, and only this cell is left.",
      set: [[29,1]] },
    // 34
    { hint: "Numbers never touch by a side.",
      set: [[30,2]] },
    // 35
    { hint: "This region needs its number, and only this cell is left.",
      set: [[39,1]] },
    // 36
    { hint: "Numbers never touch by a side.",
      set: [[47,2]] },
    // 37
    { hint: "This region needs its number, and only this cell is left.",
      set: [[46,1]] },
    // 38
    { hint: "Numbers never touch by a side.",
      set: [[45,2]] },
    // 39
    { hint: "Numbers never touch by a side.",
      set: [[54,2]] },
    // 40
    { hint: "Column 6 already has a 5.",
      set: [[53,2]] },
    // 41
    { hint: "This region needs its number, and only this cell is left.",
      set: [[43,1]] },
    // 42
    { hint: "Numbers never touch by a side.",
      set: [[51,2]] },
    // 43
    { hint: "This region needs its number, and only this cell is left.",
      set: [[62,1]] },
    // 44
    { hint: "Numbers never touch by a side.",
      set: [[63,2]] },
    // 45
    { hint: "This region needs its number, and only this cell is left.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

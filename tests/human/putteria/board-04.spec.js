// Putteria, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMzAzMDIwZzBnMGcwNzA3MDEwMzAyMDIwZzBnMDAwMDAxMDMwMzAyMGcwMDAwMGQwMTAzMGUwOTA0MDQwODBkMDEwMzA5MDkwYjBiMDgwNTAxMDYwaDBoMGgwODA4MDUwYzBjMGgwaDBoMGEwYTA1MGYwZjBmMGgwYTBhMGEwNSIsIngiOiIxMTExMTAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAxMDAwMDEwMTEwMDEwMDAxMTAwMTExMTAwIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[63,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[41,1]] },
    // 3
    { hint: "This region needs its number, and only this cell is left.",
      set: [[26,1]] },
    // 4
    { hint: "Numbers never touch by a side.",
      set: [[18,2]] },
    // 5
    { hint: "Numbers never touch by a side.",
      set: [[25,2]] },
    // 6
    { hint: "Numbers never touch by a side.",
      set: [[27,2]] },
    // 7
    { hint: "Numbers never touch by a side.",
      set: [[34,2]] },
    // 8
    { hint: "This region needs its number, and only this cell is left.",
      set: [[35,1]] },
    // 9
    { hint: "Numbers never touch by a side.",
      set: [[33,2]] },
    // 10
    { hint: "Numbers never touch by a side.",
      set: [[36,2]] },
    // 11
    { hint: "This region needs its number, and only this cell is left.",
      set: [[37,1]] },
    // 12
    { hint: "Numbers never touch by a side.",
      set: [[29,2]] },
    // 13
    { hint: "This region needs its number, and only this cell is left.",
      set: [[28,1]] },
    // 14
    { hint: "Numbers never touch by a side.",
      set: [[20,2]] },
    // 15
    { hint: "Numbers never touch by a side.",
      set: [[43,2]] },
    // 16
    { hint: "Numbers never touch by a side.",
      set: [[38,2]] },
    // 17
    { hint: "Numbers never touch by a side.",
      set: [[45,2]] },
    // 18
    { hint: "This region needs its number, and only this cell is left.",
      set: [[30,1]] },
    // 19
    { hint: "Numbers never touch by a side.",
      set: [[22,2]] },
    // 20
    { hint: "Numbers never touch by a side.",
      set: [[31,2]] },
    // 21
    { hint: "This region needs its number, and only this cell is left.",
      set: [[23,1]] },
    // 22
    { hint: "Numbers never touch by a side.",
      set: [[15,2]] },
    // 23
    { hint: "Numbers never touch by a side.",
      set: [[40,2]] },
    // 24
    { hint: "Numbers never touch by a side.",
      set: [[42,2]] },
    // 25
    { hint: "Numbers never touch by a side.",
      set: [[49,2]] },
    // 26
    { hint: "This region needs its number, and only this cell is left.",
      set: [[48,1]] },
    // 27
    { hint: "Numbers never touch by a side.",
      set: [[56,2]] },
    // 28
    { hint: "This region needs its number, and only this cell is left.",
      set: [[57,1]] },
    // 29
    { hint: "Numbers never touch by a side.",
      set: [[62,2]] },
    // 30
    { hint: "This region needs its number, and only this cell is left.",
      set: [[53,1]] },
    // 31
    { hint: "Numbers never touch by a side.",
      set: [[52,2]] },
    // 32
    { hint: "This region needs its number, and only this cell is left.",
      set: [[51,1]] },
    // 33
    { hint: "Column 7 already has a 4.",
      set: [[14,2]] },
    // 34
    { hint: "This region needs its number, and only this cell is left.",
      set: [[21,1]] },
    // 35
    { hint: "Numbers never touch by a side.",
      set: [[13,2]] },
    // 36
    { hint: "Row 3 already has a 4.",
      set: [[19,2]] },
    // 37
    { hint: "Column 8 already has a 2.",
      set: [[7,2]] },
    // 38
    { hint: "This region needs its number, and only this cell is left.",
      set: [[6,1]] },
    // 39
    { hint: "Numbers never touch by a side.",
      set: [[5,2]] },
    // 40
    { hint: "This region needs its number, and only this cell is left.",
      set: [[12,1]] },
    // 41
    { hint: "Numbers never touch by a side.",
      set: [[11,2]] },
    // 42
    { hint: "This region needs its number, and only this cell is left.",
      set: [[10,1]] },
    // 43
    { hint: "Numbers never touch by a side.",
      set: [[9,2]] },
    // 44
    { hint: "This region needs its number, and only this cell is left.",
      set: [[17,1]] },
    // 45
    { hint: "Numbers never touch by a side.",
      set: [[16,2]] },
    // 46
    { hint: "This region needs its number, and only this cell is left.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

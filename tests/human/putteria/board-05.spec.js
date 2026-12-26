// Putteria, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjksImMiOjksImciOiIwazBrMGMwMzAzMGowaDBoMGgwZDBrMGMwYzBjMGowajBoMGgwZDBrMGEwYTBjMGowajBpMGkwZDBmMGYwNjBtMG0wODBpMGkwZDBkMGYwYjA0MG0wODBpMDUwZDBkMDkwYjBiMGIwZzBpMDUwMTAyMDkwOTA3MGcwZzBlMGUwMTAxMDEwOTA3MGcwZzBnMGUwMTAxMGwwbDBsMGcwZzBnMDAiLCJ4IjoiMTEwMDAwMDAxMDAwMDExMDExMTAwMDAwMDExMTAwMDAwMDAxMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAxMDAwMTAwMDEwMDExMDAwIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[80,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[55,1]] },
    // 3
    { hint: "This region needs its number, and only this cell is left.",
      set: [[40,1]] },
    // 4
    { hint: "This region needs its number, and only this cell is left.",
      set: [[30,1]] },
    // 5
    { hint: "Numbers never touch by a side.",
      set: [[21,2]] },
    // 6
    { hint: "This region needs its number, and only this cell is left.",
      set: [[20,1]] },
    // 7
    { hint: "Numbers never touch by a side.",
      set: [[11,2]] },
    // 8
    { hint: "Numbers never touch by a side.",
      set: [[19,2]] },
    // 9
    { hint: "This region needs its number, and only this cell is left.",
      set: [[10,1]] },
    // 10
    { hint: "Numbers never touch by a side.",
      set: [[9,2]] },
    // 11
    { hint: "Numbers never touch by a side.",
      set: [[29,2]] },
    // 12
    { hint: "Numbers never touch by a side.",
      set: [[31,2]] },
    // 13
    { hint: "Numbers never touch by a side.",
      set: [[39,2]] },
    // 14
    { hint: "Numbers never touch by a side.",
      set: [[41,2]] },
    // 15
    { hint: "This region needs its number, and only this cell is left.",
      set: [[32,1]] },
    // 16
    { hint: "Numbers never touch by a side.",
      set: [[23,2]] },
    // 17
    { hint: "Numbers never touch by a side.",
      set: [[33,2]] },
    // 18
    { hint: "This region needs its number, and only this cell is left.",
      set: [[42,1]] },
    // 19
    { hint: "Numbers never touch by a side.",
      set: [[49,2]] },
    // 20
    { hint: "Numbers never touch by a side.",
      set: [[43,2]] },
    // 21
    { hint: "Numbers never touch by a side.",
      set: [[51,2]] },
    // 22
    { hint: "Numbers never touch by a side.",
      set: [[46,2]] },
    // 23
    { hint: "Numbers never touch by a side.",
      set: [[54,2]] },
    // 24
    { hint: "Numbers never touch by a side.",
      set: [[56,2]] },
    // 25
    { hint: "Numbers never touch by a side.",
      set: [[64,2]] },
    // 26
    { hint: "This region needs its number, and only this cell is left.",
      set: [[72,1]] },
    // 27
    { hint: "Numbers never touch by a side.",
      set: [[71,2]] },
    // 28
    { hint: "Numbers never touch by a side.",
      set: [[79,2]] },
    // 29
    { hint: "Row 4 already has a 3.",
      set: [[28,2]] },
    // 30
    { hint: "This region needs its number, and only this cell is left.",
      set: [[38,1]] },
    // 31
    { hint: "Numbers never touch by a side.",
      set: [[37,2]] },
    // 32
    { hint: "This region needs its number, and only this cell is left.",
      set: [[45,1]] },
    // 33
    { hint: "Numbers never touch by a side.",
      set: [[47,2]] },
    // 34
    { hint: "Row 5 already has a 2.",
      set: [[44,2]] },
    // 35
    { hint: "This region needs its number, and only this cell is left.",
      set: [[53,1]] },
    // 36
    { hint: "Numbers never touch by a side.",
      set: [[52,2]] },
    // 37
    { hint: "This region needs its number, and only this cell is left.",
      set: [[34,1]] },
    // 38
    { hint: "Numbers never touch by a side.",
      set: [[62,2]] },
    // 39
    { hint: "This region needs its number, and only this cell is left.",
      set: [[61,1]] },
    // 40
    { hint: "Numbers never touch by a side.",
      set: [[60,2]] },
    // 41
    { hint: "Numbers never touch by a side.",
      set: [[70,2]] },
    // 42
    { hint: "Column 3 already has a 3.",
      set: [[74,2]] },
    // 43
    { hint: "This region needs its number, and only this cell is left.",
      set: [[75,1]] },
    // 44
    { hint: "Numbers never touch by a side.",
      set: [[66,2]] },
    // 45
    { hint: "This region needs its number, and only this cell is left.",
      set: [[57,1]] },
    // 46
    { hint: "Numbers never touch by a side.",
      set: [[48,2]] },
    // 47
    { hint: "This region needs its number, and only this cell is left.",
      set: [[50,1]] },
    // 48
    { hint: "Numbers never touch by a side.",
      set: [[59,2]] },
    // 49
    { hint: "Numbers never touch by a side.",
      set: [[58,2]] },
    // 50
    { hint: "This region needs its number, and only this cell is left.",
      set: [[67,1]] },
    // 51
    { hint: "Numbers never touch by a side.",
      set: [[68,2]] },
    // 52
    { hint: "This region needs its number, and only this cell is left.",
      set: [[78,1]] },
    // 53
    { hint: "Column 5 already has a 2.",
      set: [[4,2]] },
    // 54
    { hint: "This region needs its number, and only this cell is left.",
      set: [[3,1]] },
    // 55
    { hint: "Numbers never touch by a side.",
      set: [[2,2]] },
    // 56
    { hint: "Numbers never touch by a side.",
      set: [[12,2]] },
    // 57
    { hint: "This region needs its number, and only this cell is left.",
      set: [[22,1]] },
    // 58
    { hint: "Row 3 already has a 5.",
      set: [[24,2]] },
    // 59
    { hint: "Suppose F1 is a number.\nThen G1 and H1 are empty cells, since row 1 already has a 5.\nNow a rule is broken at G1, H1, I1, H2 and I2: This region needs its number, and only this cell is left. So F1 is an empty cell.",
      set: [[5,2]] },
    // 60
    { hint: "This region needs its number, and only this cell is left.",
      set: [[15,1]] },
    // 61
    { hint: "Numbers never touch by a side.",
      set: [[6,2]] },
    // 62
    { hint: "This region needs its number, and only this cell is left.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

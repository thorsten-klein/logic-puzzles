// Putteria, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjksImMiOjksImciOiIwMjAyMDIwMjBqMGowZzBnMDUwMDAyMDIwMjBqMGowZzBoMDUwMDAwMDIwMjBqMGowOTA2MDYwMDAwMDAwMTA3MDcwNzA2MDYwbTBtMGIwODA4MDgwaTBpMDMwbTBtMGIwYjBjMGMwYTBhMGYwZTBiMGIwYjBjMGMwZjBmMGYwbDBsMGswZDBkMGQwZDBmMGYwazBrMGswNDA0MGQwZDBmMGYiLCJ4IjoiMTExMDAwMDAwMTAxMDExMDAwMTAwMDAwMDAwMDEwMDAwMDEwMDExMDAwMDAwMDExMDAxMDAwMDAxMDAxMTAwMDAwMDAxMTExMDAwMDAwMDAxIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[30,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[44,1]] },
    // 3
    { hint: "This region needs its number, and only this cell is left.",
      set: [[24,1]] },
    // 4
    { hint: "This region needs its number, and only this cell is left.",
      set: [[54,1]] },
    // 5
    { hint: "This region needs its number, and only this cell is left.",
      set: [[16,1]] },
    // 6
    { hint: "Numbers never touch by a side.",
      set: [[7,2]] },
    // 7
    { hint: "Numbers never touch by a side.",
      set: [[15,2]] },
    // 8
    { hint: "This region needs its number, and only this cell is left.",
      set: [[6,1]] },
    // 9
    { hint: "Numbers never touch by a side.",
      set: [[5,2]] },
    // 10
    { hint: "Numbers never touch by a side.",
      set: [[17,2]] },
    // 11
    { hint: "This region needs its number, and only this cell is left.",
      set: [[8,1]] },
    // 12
    { hint: "Numbers never touch by a side.",
      set: [[25,2]] },
    // 13
    { hint: "Numbers never touch by a side.",
      set: [[21,2]] },
    // 14
    { hint: "Numbers never touch by a side.",
      set: [[23,2]] },
    // 15
    { hint: "Numbers never touch by a side.",
      set: [[33,2]] },
    // 16
    { hint: "Numbers never touch by a side.",
      set: [[29,2]] },
    // 17
    { hint: "Numbers never touch by a side.",
      set: [[31,2]] },
    // 18
    { hint: "This region needs its number, and only this cell is left.",
      set: [[32,1]] },
    // 19
    { hint: "Numbers never touch by a side.",
      set: [[39,2]] },
    // 20
    { hint: "Numbers never touch by a side.",
      set: [[41,2]] },
    // 21
    { hint: "This region needs its number, and only this cell is left.",
      set: [[40,1]] },
    // 22
    { hint: "Numbers never touch by a side.",
      set: [[35,2]] },
    // 23
    { hint: "This region needs its number, and only this cell is left.",
      set: [[26,1]] },
    // 24
    { hint: "Numbers never touch by a side.",
      set: [[49,2]] },
    // 25
    { hint: "This region needs its number, and only this cell is left.",
      set: [[58,1]] },
    // 26
    { hint: "Numbers never touch by a side.",
      set: [[43,2]] },
    // 27
    { hint: "This region needs its number, and only this cell is left.",
      set: [[42,1]] },
    // 28
    { hint: "Numbers never touch by a side.",
      set: [[51,2]] },
    // 29
    { hint: "This region needs its number, and only this cell is left.",
      set: [[52,1]] },
    // 30
    { hint: "Numbers never touch by a side.",
      set: [[53,2]] },
    // 31
    { hint: "Numbers never touch by a side.",
      set: [[45,2]] },
    // 32
    { hint: "This region needs its number, and only this cell is left.",
      set: [[36,1]] },
    // 33
    { hint: "Numbers never touch by a side.",
      set: [[27,2]] },
    // 34
    { hint: "This region needs its number, and only this cell is left.",
      set: [[19,1]] },
    // 35
    { hint: "Numbers never touch by a side.",
      set: [[10,2]] },
    // 36
    { hint: "Numbers never touch by a side.",
      set: [[20,2]] },
    // 37
    { hint: "Numbers never touch by a side.",
      set: [[61,2]] },
    // 38
    { hint: "Numbers never touch by a side.",
      set: [[55,2]] },
    // 39
    { hint: "Numbers never touch by a side.",
      set: [[63,2]] },
    // 40
    { hint: "This region needs its number, and only this cell is left.",
      set: [[64,1]] },
    // 41
    { hint: "Numbers never touch by a side.",
      set: [[57,2]] },
    // 42
    { hint: "This region needs its number, and only this cell is left.",
      set: [[48,1]] },
    // 43
    { hint: "Numbers never touch by a side.",
      set: [[67,2]] },
    // 44
    { hint: "Numbers never touch by a side.",
      set: [[65,2]] },
    // 45
    { hint: "Numbers never touch by a side.",
      set: [[73,2]] },
    // 46
    { hint: "Row 3 already has a 6.",
      set: [[22,2]] },
    // 47
    { hint: "This region needs its number, and only this cell is left.",
      set: [[4,1]] },
    // 48
    { hint: "Numbers never touch by a side.",
      set: [[3,2]] },
    // 49
    { hint: "This region needs its number, and only this cell is left.",
      set: [[12,1]] },
    // 50
    { hint: "Column 1 already has a 4.",
      set: [[72,2]] },
    // 51
    { hint: "This region needs its number, and only this cell is left.",
      set: [[74,1]] },
    // 52
    { hint: "Numbers never touch by a side.",
      set: [[75,2]] },
    // 53
    { hint: "This region needs its number, and only this cell is left.",
      set: [[76,1]] },
    // 54
    { hint: "Numbers never touch by a side.",
      set: [[77,2]] },
    // 55
    { hint: "Column 4 already has a 6.",
      set: [[66,2]] },
    // 56
    { hint: "This region needs its number, and only this cell is left.",
      set: [[78,1]] },
    // 57
    { hint: "Numbers never touch by a side.",
      set: [[79,2]] },
    // 58
    { hint: "This region needs its number, and only this cell is left.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

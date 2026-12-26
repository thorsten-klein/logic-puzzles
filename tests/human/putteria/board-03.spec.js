// Putteria, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjcsImMiOjcsImciOiIwYTBhMDAwOTA5MDkwMzA0MDQwNDA5MDIwMjAzMDQwODA0MDIwMjAzMDMwODA4MDgwMjA3MDcwNzA4MDgwODAxMDEwNzBiMGMwYzBjMDYwNjBkMGIwNTA1MDUwNTA1MGQwYiIsIngiOiIwMDAwMTAxMDAwMDAxMDAxMDAxMDAwMTAwMDAwMDExMDAwMDAxMDAxMDAwMTAwMDAwIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[2,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[38,1]] },
    // 3
    { hint: "Numbers never touch by a side.",
      set: [[1,2]] },
    // 4
    { hint: "This region needs its number, and only this cell is left.",
      set: [[0,1]] },
    // 5
    { hint: "Numbers never touch by a side.",
      set: [[7,2]] },
    // 6
    { hint: "Numbers never touch by a side.",
      set: [[3,2]] },
    // 7
    { hint: "Numbers never touch by a side.",
      set: [[9,2]] },
    // 8
    { hint: "Numbers never touch by a side.",
      set: [[31,2]] },
    // 9
    { hint: "This region needs its number, and only this cell is left.",
      set: [[32,1]] },
    // 10
    { hint: "Numbers never touch by a side.",
      set: [[25,2]] },
    // 11
    { hint: "Numbers never touch by a side.",
      set: [[33,2]] },
    // 12
    { hint: "Numbers never touch by a side.",
      set: [[37,2]] },
    // 13
    { hint: "This region needs its number, and only this cell is left.",
      set: [[35,1]] },
    // 14
    { hint: "Numbers never touch by a side.",
      set: [[28,2]] },
    // 15
    { hint: "Numbers never touch by a side.",
      set: [[42,2]] },
    // 16
    { hint: "Numbers never touch by a side.",
      set: [[45,2]] },
    // 17
    { hint: "Row 6 already has a 3.",
      set: [[41,2]] },
    // 18
    { hint: "Row 6 already has a 2.",
      set: [[40,2]] },
    // 19
    { hint: "This region needs its number, and only this cell is left.",
      set: [[47,1]] },
    // 20
    { hint: "Numbers never touch by a side.",
      set: [[46,2]] },
    // 21
    { hint: "This region needs its number, and only this cell is left.",
      set: [[44,1]] },
    // 22
    { hint: "Numbers never touch by a side.",
      set: [[48,2]] },
    // 23
    { hint: "This region needs its number, and only this cell is left.",
      set: [[34,1]] },
    // 24
    { hint: "Numbers never touch by a side.",
      set: [[27,2]] },
    // 25
    { hint: "This region needs its number, and only this cell is left.",
      set: [[26,1]] },
    // 26
    { hint: "Numbers never touch by a side.",
      set: [[19,2]] },
    // 27
    { hint: "Column 3 already has a 5.",
      set: [[16,2]] },
    // 28
    { hint: "Column 6 already has a 4.",
      set: [[5,2]] },
    // 29
    { hint: "This region needs its number, and only this cell is left.",
      set: [[10,1]] },
    // 30
    { hint: "Numbers never touch by a side.",
      set: [[11,2]] },
    // 31
    { hint: "Numbers never touch by a side.",
      set: [[17,2]] },
    // 32
    { hint: "This region needs its number, and only this cell is left.",
      set: [[24,1]] },
    // 33
    { hint: "Numbers never touch by a side.",
      set: [[23,2]] },
    // 34
    { hint: "This region needs its number, and only this cell is left.",
      set: [[21,1]] },
    // 35
    { hint: "Numbers never touch by a side.",
      set: [[14,2]] },
    // 36
    { hint: "This region needs its number, and only this cell is left.",
      set: [[8,1]] },
    // 37
    { hint: "Row 2 already has a 4.",
      set: [[13,2]] },
    // 38
    { hint: "This region needs its number, and only this cell is left.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

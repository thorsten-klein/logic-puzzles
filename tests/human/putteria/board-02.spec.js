// Putteria, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjYsImMiOjYsImciOiIwOTAzMDMwMDAwMDAwNzA4MDgwMDAwMDAwNzA4MDgwMjA2MDYwNDA0MDIwMjA2MDYwNDA0MDEwNTA1MDUwNDAxMDEwNTA1MDUiLCJ4IjoiMDAwMDExMDAwMTAwMDAwMDAxMDAwMTExMDAwMTEwMDAwMDEwIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[16,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[0,1]] },
    // 3
    { hint: "Numbers never touch by a side.",
      set: [[1,2]] },
    // 4
    { hint: "This region needs its number, and only this cell is left.",
      set: [[2,1]] },
    // 5
    { hint: "Numbers never touch by a side.",
      set: [[6,2]] },
    // 6
    { hint: "This region needs its number, and only this cell is left.",
      set: [[12,1]] },
    // 7
    { hint: "Numbers never touch by a side.",
      set: [[3,2]] },
    // 8
    { hint: "Numbers never touch by a side.",
      set: [[8,2]] },
    // 9
    { hint: "Numbers never touch by a side.",
      set: [[10,2]] },
    // 10
    { hint: "This region needs its number, and only this cell is left.",
      set: [[11,1]] },
    // 11
    { hint: "Numbers never touch by a side.",
      set: [[13,2]] },
    // 12
    { hint: "Numbers never touch by a side.",
      set: [[18,2]] },
    // 13
    { hint: "Numbers never touch by a side.",
      set: [[15,2]] },
    // 14
    { hint: "This region needs its number, and only this cell is left.",
      set: [[20,1]] },
    // 15
    { hint: "Numbers never touch by a side.",
      set: [[14,2]] },
    // 16
    { hint: "This region needs its number, and only this cell is left.",
      set: [[7,1]] },
    // 17
    { hint: "Numbers never touch by a side.",
      set: [[19,2]] },
    // 18
    { hint: "Numbers never touch by a side.",
      set: [[26,2]] },
    // 19
    { hint: "Column 3 already has a 3.",
      set: [[32,2]] },
    // 20
    { hint: "This region needs its number, and only this cell is left.",
      set: [[31,1]] },
    // 21
    { hint: "Numbers never touch by a side.",
      set: [[25,2]] },
    // 22
    { hint: "Numbers never touch by a side.",
      set: [[30,2]] },
    // 23
    { hint: "This region needs its number, and only this cell is left.",
      set: [[24,1]] },
    // 24
    { hint: "Column 6 already has a 6.",
      set: [[29,2],[35,2]] },
    // 25
    { hint: "This region needs its number, and only this cell is left.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

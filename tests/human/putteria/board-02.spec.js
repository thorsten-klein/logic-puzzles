// Putteria, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDAwMDAwMDQwMDAyMDMwMzAzMDQwNzA3MDcwMzAzMDQwODA3MDcwOTA5MDEwODA1MDkwOTA2MDEwODA1MDkwOTAxMDEiLCJ4IjoiMTAwMTAwMDAwMTAwMDAxMDExMDAwMDAxMDAwMDAwMTEwMTAwIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[7,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[25,1]] },
    // 3
    { hint: "This region needs its number, and only this cell is left.",
      set: [[28,1]] },
    // 4
    { hint: "Numbers never touch by a side.",
      set: [[1,2]] },
    // 5
    { hint: "Numbers never touch by a side.",
      set: [[6,2]] },
    // 6
    { hint: "Numbers never touch by a side.",
      set: [[8,2]] },
    // 7
    { hint: "Numbers never touch by a side.",
      set: [[13,2]] },
    // 8
    { hint: "Numbers never touch by a side.",
      set: [[19,2]] },
    // 9
    { hint: "Numbers never touch by a side.",
      set: [[22,2]] },
    // 10
    { hint: "Numbers never touch by a side.",
      set: [[24,2]] },
    // 11
    { hint: "This region needs its number, and only this cell is left.",
      set: [[18,1]] },
    // 12
    { hint: "Numbers never touch by a side.",
      set: [[12,2]] },
    // 13
    { hint: "This region needs its number, and only this cell is left.",
      set: [[20,1]] },
    // 14
    { hint: "Numbers never touch by a side.",
      set: [[21,2]] },
    // 15
    { hint: "Numbers never touch by a side.",
      set: [[26,2]] },
    // 16
    { hint: "Numbers never touch by a side.",
      set: [[27,2]] },
    // 17
    { hint: "This region needs its number, and only this cell is left.",
      set: [[32,1]] },
    // 18
    { hint: "Numbers never touch by a side.",
      set: [[29,2]] },
    // 19
    { hint: "Numbers never touch by a side.",
      set: [[34,2]] },
    // 20
    { hint: "This region needs its number, and only this cell is left.",
      set: [[35,1]] },
    // 21
    { hint: "Column 3 already has a 6.",
      set: [[2,2]] },
    // 22
    { hint: "This region needs its number, and only this cell is left.",
      set: [[4,1]] },
    // 23
    { hint: "Numbers never touch by a side.",
      set: [[5,2]] },
    // 24
    { hint: "This region needs its number, and only this cell is left.",
      set: [[11,1]] },
    // 25
    { hint: "Numbers never touch by a side.",
      set: [[10,2]] },
    // 26
    { hint: "This region needs its number, and only this cell is left.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

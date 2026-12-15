// Putteria, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMzAyMDAwMDAxMDIwMjAwMDAwMTAyMDIwMDAxMDEwNDA0MDQwNjA2MDQwNDA1MDUwNSIsIngiOiIwMDAwMDAxMDExMDEwMDAwMTAwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[0,1]] },
    // 2
    { hint: "Numbers never touch by a side.",
      set: [[1,2]] },
    // 3
    { hint: "Numbers never touch by a side.",
      set: [[5,2]] },
    // 4
    { hint: "This region needs its number, and only this cell is left.",
      set: [[10,1]] },
    // 5
    { hint: "Numbers never touch by a side.",
      set: [[15,2]] },
    // 6
    { hint: "Row 3 already has a 5.",
      set: [[12,2]] },
    // 7
    { hint: "Column 1 already has a 5.",
      set: [[20,2]] },
    // 8
    { hint: "This region needs its number, and only this cell is left.",
      set: [[17,1]] },
    // 9
    { hint: "Numbers never touch by a side.",
      set: [[18,2]] },
    // 10
    { hint: "This region needs its number, and only this cell is left.",
      set: [[19,1]] },
    // 11
    { hint: "Numbers never touch by a side.",
      set: [[14,2]] },
    // 12
    { hint: "Numbers never touch by a side.",
      set: [[22,2]] },
    // 13
    { hint: "Numbers never touch by a side.",
      set: [[24,2]] },
    // 14
    { hint: "This region needs its number, and only this cell is left.",
      set: [[23,1]] },
    // 15
    { hint: "Column 3 already has a 5.",
      set: [[2,2],[7,2]] },
    // 16
    { hint: "This region needs its number, and only this cell is left.",
      set: [[3,1]] },
    // 17
    { hint: "Numbers never touch by a side.",
      set: [[4,2]] },
    // 18
    { hint: "This region needs its number, and only this cell is left.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

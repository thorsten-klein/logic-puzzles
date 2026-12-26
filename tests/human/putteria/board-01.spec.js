// Putteria, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjUsImMiOjUsImciOiIwNTA1MDUwNTAzMDIwMjAyMDIwMzAyMDYwNDA0MDMwNjA2MDAwNDAzMDYwNjAwMDEwMSIsIngiOiIxMDAxMDAxMDAxMDEwMDAwMDAwMDExMDAwIn19',
  steps: [
    // 1
    { hint: "Suppose E1 is a number.\nThen B1 and C1 are empty cells, since row 1 already has a 4.\nNow a rule is broken at A1, B1, C1 and D1: This region needs its number, and only this cell is left. So E1 is an empty cell.",
      set: [[4,2]] },
    // 2
    { hint: "Suppose C5 is a number.\nThen D5 and E5 are empty cells, since row 5 already has a 2.\nNow a rule is broken at D5 and E5: This region needs its number, and only this cell is left. So C5 is an empty cell.",
      set: [[22,2]] },
    // 3
    { hint: "This region needs its number, and only this cell is left.",
      set: [[17,1]] },
    // 4
    { hint: "Numbers never touch by a side.",
      set: [[12,2]] },
    // 5
    { hint: "Numbers never touch by a side.",
      set: [[16,2]] },
    // 6
    { hint: "This region needs its number, and only this cell is left.",
      set: [[15,1]] },
    // 7
    { hint: "Numbers never touch by a side.",
      set: [[10,2]] },
    // 8
    { hint: "Numbers never touch by a side.",
      set: [[18,2]] },
    // 9
    { hint: "This region needs its number, and only this cell is left.",
      set: [[13,1]] },
    // 10
    { hint: "Numbers never touch by a side.",
      set: [[8,2]] },
    // 11
    { hint: "Numbers never touch by a side.",
      set: [[14,2]] },
    // 12
    { hint: "This region needs its number, and only this cell is left.",
      set: [[19,1]] },
    // 13
    { hint: "Numbers never touch by a side.",
      set: [[24,2]] },
    // 14
    { hint: "This region needs its number, and only this cell is left.",
      set: [[23,1]] },
    // 15
    { hint: "Column 1 already has a 5.",
      set: [[5,2]] },
    // 16
    { hint: "This region needs its number, and only this cell is left.",
      set: [[7,1]] },
    // 17
    { hint: "Numbers never touch by a side.",
      set: [[2,2]] },
    // 18
    { hint: "This region needs its number, and only this cell is left.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

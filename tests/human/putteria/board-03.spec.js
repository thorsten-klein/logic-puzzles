// Putteria, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('putteria', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicHV0dGVyaWEiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMzAzMGQwZDBkMDkwOTAzMDIwMjBkMDgwOTA5MDMwYTAyMDIwMDAwMDkwMzBhMDYwMjAwMDEwMTA0MDcwNjAyMDAwMTA1MDQwNDBjMGMwMDA1MDUwNDA0MGMwYjBiMDUwNSIsIngiOiIwMDAwMDEwMDAwMDAwMTAwMDEwMDAwMDAwMDAxMDAwMTEwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[29,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[11,1]] },
    // 3
    { hint: "Numbers never touch by a side.",
      set: [[4,2]] },
    // 4
    { hint: "Numbers never touch by a side.",
      set: [[10,2]] },
    // 5
    { hint: "Numbers never touch by a side.",
      set: [[12,2]] },
    // 6
    { hint: "Numbers never touch by a side.",
      set: [[18,2]] },
    // 7
    { hint: "Numbers never touch by a side.",
      set: [[22,2]] },
    // 8
    { hint: "This region needs its number, and only this cell is left.",
      set: [[15,1]] },
    // 9
    { hint: "Numbers never touch by a side.",
      set: [[8,2]] },
    // 10
    { hint: "Numbers never touch by a side.",
      set: [[14,2]] },
    // 11
    { hint: "Numbers never touch by a side.",
      set: [[16,2]] },
    // 12
    { hint: "Numbers never touch by a side.",
      set: [[28,2]] },
    // 13
    { hint: "Numbers never touch by a side.",
      set: [[30,2]] },
    // 14
    { hint: "This region needs its number, and only this cell is left.",
      set: [[23,1]] },
    // 15
    { hint: "Numbers never touch by a side.",
      set: [[24,2]] },
    // 16
    { hint: "This region needs its number, and only this cell is left.",
      set: [[9,1]] },
    // 17
    { hint: "Numbers never touch by a side.",
      set: [[2,2]] },
    // 18
    { hint: "This region needs its number, and only this cell is left.",
      set: [[3,1]] },
    // 19
    { hint: "Numbers never touch by a side.",
      set: [[36,2]] },
    // 20
    { hint: "Suppose G5 is a number.\nThen F6, G6, F7 and G7 are empty cells, since this region already has its number.\nThen F5 is an empty cell, since numbers never touch by a side.\nThen G1 and G3 are empty cells, since column 7 already has a 5.\nThen F4 is a number, since this region needs its number, and only this cell is left.\nNow a rule is broken at F1, G1, F2, G2 and G3: This region already has its number.\nThat is not possible, so G5 must be an empty cell.",
      set: [[34,2]] },
    // 21
    { hint: "Suppose G6 is a number.\nThen F6, F7 and G7 are empty cells, since this region already has its number.\nThen A6 and E6 are empty cells, since row 6 already has a 5.\nThen G1 and G3 are empty cells, since column 7 already has a 5.\nNow a rule is broken at F1, G1, F2, G2 and G3: This region already has its number.\nThat is not possible, so G6 must be an empty cell.",
      set: [[41,2]] },
    // 22
    { hint: "Suppose G7 is a number.\nThen F6 and F7 are empty cells, since this region already has its number.\nThen A7 and B7 are empty cells, since row 7 already has a 5.\nThen G1 and G3 are empty cells, since column 7 already has a 5.\nThen A6 is a number, since this region needs its number, and only this cell is left.\nNow a rule is broken at F1, G1, F2, G2 and G3: This region already has its number.\nThat is not possible, so G7 must be an empty cell.",
      set: [[48,2]] },
    // 23
    { hint: "Suppose F3 is a number.\nThen E4 and E6 are empty cells, since this region already has its number.\nThen G3 and F4 are empty cells, since numbers never touch by a side.\nThen F6 and F7 are empty cells, since column 6 already has a 5.\nThen F5 is a number, since this region needs its number, and only this cell is left.\nNow a rule is broken at G5, F6, G6, F7 and G7: This region already has its number.\nThat is not possible, so F3 must be an empty cell.",
      set: [[19,2]] },
    // 24
    { hint: "Suppose F6 is a number.\nThen F7 is an empty cell, since this region already has its number.\nThen F5 and E6 are empty cells, since numbers never touch by a side.\nThen A6 is an empty cell, since row 6 already has a 5.\nThen E4 and F4 are numbers, since this region needs its number, and only this cell is left.\nNow a rule is broken at E4 and F4: Numbers never touch by a side.\nThat is not possible, so F6 must be an empty cell.",
      set: [[40,2]] },
    // 25
    { hint: "This region needs its number, and only this cell is left.",
      set: [[47,1]] },
    // 26
    { hint: "Numbers never touch by a side.",
      set: [[46,2]] },
    // 27
    { hint: "This region needs its number, and only this cell is left.",
      set: [[45,1]] },
    // 28
    { hint: "Numbers never touch by a side.",
      set: [[38,2]] },
    // 29
    { hint: "Numbers never touch by a side.",
      set: [[44,2]] },
    // 30
    { hint: "This region needs its number, and only this cell is left.",
      set: [[37,1]] },
    // 31
    { hint: "Row 7 already has a 5.",
      set: [[42,2],[43,2]] },
    // 32
    { hint: "This region needs its number, and only this cell is left.",
      set: [[35,1]] },
    // 33
    { hint: "Row 6 already has a 5.",
      set: [[39,2]] },
    // 34
    { hint: "This region needs its number, and only this cell is left.",
      set: [[25,1]] },
    // 35
    { hint: "Numbers never touch by a side.",
      set: [[26,2]] },
    // 36
    { hint: "This region needs its number, and only this cell is left.",
      set: [[33,1]] },
    // 37
    { hint: "Row 4 already has a 5.",
      set: [[21,2]] },
    // 38
    { hint: "Column 1 already has a 5.",
      set: [[0,2],[7,2]] },
    // 39
    { hint: "This region needs its number, and only this cell is left.",
      set: [[1,1]] },
    // 40
    { hint: "Row 1 already has a 5.",
      set: [[6,2]] },
    // 41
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

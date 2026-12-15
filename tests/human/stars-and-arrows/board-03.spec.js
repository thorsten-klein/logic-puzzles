// Stars and Arrows, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6OCwiYSI6Ii4uLi42Li4uLi4uLi4uMjQuLi4uLi43Li4uNTYuLjEuLjYxNTA3LjYuLi4uLi4uLi4uLjAuLi4uLi4uMi4uLjQiLCJyIjoiMiwxLDIsMiwwLDQsMywyIiwiYyI6IjQsMSwxLDEsMSw0LDIsMiJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[6,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[31,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[40,1]] },
    // 4
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[1,2]] },
    // 5
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[2,2]] },
    // 6
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[9,2]] },
    // 7
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[11,2]] },
    // 8
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[12,2]] },
    // 9
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[16,2]] },
    // 10
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[17,2]] },
    // 11
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[18,2]] },
    // 12
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[19,2]] },
    // 13
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[5,1]] },
    // 14
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[23,2]] },
    // 15
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[24,2]] },
    // 16
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[28,2]] },
    // 17
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[20,1]] },
    // 18
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[29,2]] },
    // 19
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[44,2]] },
    // 20
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[46,2]] },
    // 21
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[55,1]] },
    // 22
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[47,2]] },
    // 23
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[49,2]] },
    // 24
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[52,2]] },
    // 25
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[54,2]] },
    // 26
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[58,2]] },
    // 27
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[61,2]] },
    // 28
    { hint: "Row 1 already has its stars.",
      set: [[0,2],[3,2],[7,2]] },
    // 29
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[21,1]] },
    // 30
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[43,1]] },
    // 31
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[45,1]] },
    // 32
    { hint: "Row 4 needs more stars, and only these cells are left.",
      set: [[25,1]] },
    // 33
    { hint: "This arrow already points at its star.",
      set: [[32,2]] },
    // 34
    { hint: "Row 5 already has its stars.",
      set: [[38,2]] },
    // 35
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[62,1]] },
    // 36
    { hint: "Column 1 needs more stars, and only these cells are left.",
      set: [[8,1],[48,1],[56,1]] },
    // 37
    { hint: "This arrow already points at its star.",
      set: [[13,2],[10,2]] },
    // 38
    { hint: "This arrow already points at its star.",
      set: [[41,2]] },
    // 39
    { hint: "This arrow already points at its star.",
      set: [[57,2]] },
    // 40
    { hint: "Row 6 needs more stars, and only these cells are left.",
      set: [[42,1]] },
    // 41
    { hint: "This arrow already points at its star.",
      set: [[50,2]] },
    // 42
    { hint: "Row 7 needs more stars, and only these cells are left.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

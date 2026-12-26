// Stars and Arrows, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6OCwiYSI6Ii4uLjYuLi4uLi4uLi4uLjIuLi4uLi4uLjcuLjI0Li4uMS4uLi4uMy43Li4uNTMuLjUuNS4zLjYuLi4uLi4uLjQiLCJyIjoiMSwxLDIsMiwxLDMsMiwzIiwiYyI6IjIsNCwyLDEsMSwyLDIsMSJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[56,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[39,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[61,1]] },
    // 4
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[2,2]] },
    // 5
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[4,2]] },
    // 6
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[5,2]] },
    // 7
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[7,2]] },
    // 8
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[9,2]] },
    // 9
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[10,2]] },
    // 10
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[17,1]] },
    // 11
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[13,2]] },
    // 12
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[16,2]] },
    // 13
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[21,2]] },
    // 14
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[31,2]] },
    // 15
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[35,2]] },
    // 16
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[36,2]] },
    // 17
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[57,2]] },
    // 18
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[59,2]] },
    // 19
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[62,2]] },
    // 20
    { hint: "Row 5 already has its stars.",
      set: [[33,2],[34,2],[37,2]] },
    // 21
    { hint: "Column 8 already has its stars.",
      set: [[23,2],[47,2],[55,2]] },
    // 22
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[30,1]] },
    // 23
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[46,1]] },
    // 24
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[53,1]] },
    // 25
    { hint: "Column 6 already has its stars.",
      set: [[29,2]] },
    // 26
    { hint: "Column 7 already has its stars.",
      set: [[6,2],[14,2],[22,2]] },
    // 27
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[43,1]] },
    // 28
    { hint: "Column 4 already has its stars.",
      set: [[11,2],[19,2],[51,2]] },
    // 29
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[1,1]] },
    // 30
    { hint: "Row 1 already has its stars.",
      set: [[0,2]] },
    // 31
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[18,1]] },
    // 32
    { hint: "Row 3 already has its stars.",
      set: [[20,2]] },
    // 33
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[41,1]] },
    // 34
    { hint: "Row 6 already has its stars.",
      set: [[42,2]] },
    // 35
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[60,1]] },
    // 36
    { hint: "Row 7 needs more stars, and only these cells are left.",
      set: [[49,1]] },
    // 37
    { hint: "This arrow already points at its star.",
      set: [[58,2]] },
    // 38
    { hint: "Column 1 needs more stars, and only these cells are left.",
      set: [[8,1]] },
    // 39
    { hint: "This arrow already points at its star.",
      set: [[12,2]] },
    // 40
    { hint: "Column 2 already has its stars.",
      set: [[25,2]] },
    // 41
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Stars and Arrows, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6NiwiYSI6Ii4uMy4uLi4xLi4uMi4uLjMuLi4uLjI2LjUuNDczLi4uLi4uLiIsInIiOiIxLDEsNCwxLDEsMiIsImMiOiIxLDEsNCwwLDIsMiJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[32,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[34,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[29,1]] },
    // 4
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[0,2]] },
    // 5
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[1,2]] },
    // 6
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[4,2]] },
    // 7
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[9,2]] },
    // 8
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[19,2]] },
    // 9
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[14,1]] },
    // 10
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[12,1]] },
    // 11
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[23,2]] },
    // 12
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[30,2]] },
    // 13
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[33,2]] },
    // 14
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[35,2]] },
    // 15
    { hint: "Row 5 already has its stars.",
      set: [[25,2]] },
    // 16
    { hint: "Row 6 already has its stars.",
      set: [[31,2]] },
    // 17
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[13,1]] },
    // 18
    { hint: "Column 1 already has its stars.",
      set: [[6,2],[18,2]] },
    // 19
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[20,1]] },
    // 20
    { hint: "Column 3 needs more stars, and only these cells are left.",
      set: [[8,1]] },
    // 21
    { hint: "This arrow already points at its star.",
      set: [[10,2]] },
    // 22
    { hint: "Column 4 already has its stars.",
      set: [[3,2]] },
    // 23
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[5,1]] },
    // 24
    { hint: "Column 5 needs more stars, and only these cells are left.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

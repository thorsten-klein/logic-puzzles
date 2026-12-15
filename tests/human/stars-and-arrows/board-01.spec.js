// Stars and Arrows, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6NSwiYSI6Ii4yLi4uLi4uNzQxLi4xLi4uMC4uLjAuLi4iLCJyIjoiMywxLDEsMCwyIiwiYyI6IjIsMSwxLDIsMSJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[0,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[14,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[3,1]] },
    // 4
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[4,2]] },
    // 5
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[5,2]] },
    // 6
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[19,2]] },
    // 7
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[22,2]] },
    // 8
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[24,2]] },
    // 9
    { hint: "Row 1 needs more stars, and only these cells are left.",
      set: [[2,1]] },
    // 10
    { hint: "This arrow already points at its star.",
      set: [[12,2],[7,2]] },
    // 11
    { hint: "Row 2 needs more stars, and only these cells are left.",
      set: [[6,1]] },
    // 12
    { hint: "This arrow already points at its star.",
      set: [[16,2],[11,2]] },
    // 13
    { hint: "Row 4 already has its stars.",
      set: [[15,2],[18,2]] },
    // 14
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[20,1]] },
    // 15
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

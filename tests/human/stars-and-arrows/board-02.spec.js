// Stars and Arrows, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6NiwiYSI6Ii4uLi4uLi4yLi4uLi4uNS41Li4xNTQuNC4uMjc2NC4uLi4uLiIsInIiOiIzLDQsMCwwLDEsMyIsImMiOiIzLDEsMiwxLDMsMSJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[6,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[11,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[0,1]] },
    // 4
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[34,1]] },
    // 5
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[33,1]] },
    // 6
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[3,2]] },
    // 7
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[9,2]] },
    // 8
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[4,1]] },
    // 9
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[2,1]] },
    // 10
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[12,2]] },
    // 11
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[13,2]] },
    // 12
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[15,2]] },
    // 13
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[17,2]] },
    // 14
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[18,2]] },
    // 15
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[25,2]] },
    // 16
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[31,1]] },
    // 17
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[24,1]] },
    // 18
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[30,2]] },
    // 19
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[32,2]] },
    // 20
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[35,2]] },
    // 21
    { hint: "Row 1 already has its stars.",
      set: [[1,2],[5,2]] },
    // 22
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[10,1]] },
    // 23
    { hint: "Row 2 needs more stars, and only these cells are left.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

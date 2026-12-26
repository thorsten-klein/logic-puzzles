// Stars and Arrows, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6NSwiYSI6Ii4uLi4uLi41My4uLi43MjcuLi4uMC4zLjQiLCJyIjoiMSwyLDEsMiwyIiwiYyI6IjEsMiwwLDMsMiJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[3,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[9,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[19,1]] },
    // 4
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[21,1]] },
    // 5
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[23,1]] },
    // 6
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[0,2]] },
    // 7
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[1,2]] },
    // 8
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[2,2]] },
    // 9
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[4,2]] },
    // 10
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[10,2]] },
    // 11
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[5,1]] },
    // 12
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[12,2]] },
    // 13
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[11,1]] },
    // 14
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[16,2]] },
    // 15
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[17,2]] },
    // 16
    { hint: "Row 2 already has its stars.",
      set: [[6,2]] },
    // 17
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

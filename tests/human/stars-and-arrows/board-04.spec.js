// Stars and Arrows, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6OSwiYSI6Ii4uLi4uLi4uLjA1Li4uLi4zLi41LjYxMC4uLi4uLjIuLi43LjUuNzEuLjUuLi4xNS4uLi4zLi4uLi4uNTc2Li43Li4uLi4uNi4yLi4uLi4uLiIsInIiOiI0LDMsMSwxLDEsNCwxLDIsNSIsImMiOiI0LDEsMywxLDIsMSwzLDIsNSJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[0,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[2,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[17,1]] },
    // 4
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[44,1]] },
    // 5
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[26,1]] },
    // 6
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[55,1]] },
    // 7
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[53,1]] },
    // 8
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[74,1]] },
    // 9
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[79,1]] },
    // 10
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[72,1]] },
    // 11
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[1,2]] },
    // 12
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[6,2]] },
    // 13
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[8,2]] },
    // 14
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[13,2]] },
    // 15
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[18,2]] },
    // 16
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[24,2]] },
    // 17
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[25,2]] },
    // 18
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[28,2]] },
    // 19
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[29,2]] },
    // 20
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[27,1]] },
    // 21
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[31,2]] },
    // 22
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[32,2]] },
    // 23
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[33,2]] },
    // 24
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[41,2]] },
    // 25
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[48,2]] },
    // 26
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[50,2]] },
    // 27
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[54,2]] },
    // 28
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[56,2]] },
    // 29
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[58,2]] },
    // 30
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[62,2]] },
    // 31
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[63,2]] },
    // 32
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[65,2]] },
    // 33
    { hint: "Row 3 already has its stars.",
      set: [[20,2]] },
    // 34
    { hint: "Row 4 already has its stars.",
      set: [[35,2]] },
    // 35
    { hint: "Row 5 already has its stars.",
      set: [[37,2],[40,2],[43,2]] },
    // 36
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[45,1]] },
    // 37
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[51,1]] },
    // 38
    { hint: "Row 6 needs more stars, and only these cells are left.",
      set: [[49,1]] },
    // 39
    { hint: "This arrow already points at its star.",
      set: [[67,2],[76,2]] },
    // 40
    { hint: "Row 7 already has its stars.",
      set: [[57,2]] },
    // 41
    { hint: "Column 3 needs more stars, and only these cells are left.",
      set: [[11,1]] },
    // 42
    { hint: "This arrow already points at its star.",
      set: [[3,2]] },
    // 43
    { hint: "Column 5 needs more stars, and only these cells are left.",
      set: [[4,1]] },
    // 44
    { hint: "This arrow already points at its star.",
      set: [[12,2]] },
    // 45
    { hint: "Column 9 needs more stars, and only these cells are left.",
      set: [[80,1]] },
    // 46
    { hint: "This arrow already points at its star.",
      set: [[70,2]] },
    // 47
    { hint: "Column 8 needs more stars, and only these cells are left.",
      set: [[7,1]] },
    // 48
    { hint: "This arrow already points at its star.",
      set: [[15,2]] },
    // 49
    { hint: "Row 1 already has its stars.",
      set: [[5,2]] },
    // 50
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[14,1]] },
    // 51
    { hint: "Column 6 already has its stars.",
      set: [[68,2],[77,2]] },
    // 52
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[78,1]] },
    // 53
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[69,1]] },
    // 54
    { hint: "Row 8 needs more stars, and only these cells are left.",
      set: [[66,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

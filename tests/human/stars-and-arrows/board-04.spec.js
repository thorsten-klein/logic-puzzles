// Stars and Arrows, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6OSwiYSI6Ii4uLjcuLjYuLjAuLjEuLi4uLi4yMC4uMTQuLi42Li42Li41Li41Li4uLjEuLi4uLi4uLi4uLi4uNi42Li4zLi4zNS4uLi4uLi4uLi41Li4zLiIsInIiOiIzLDEsMiwxLDIsMiwyLDIsNSIsImMiOiI2LDAsMiwxLDIsMiwxLDMsMyJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[0,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[18,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[36,1]] },
    // 4
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[26,1]] },
    // 5
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[72,1]] },
    // 6
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[62,1]] },
    // 7
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[80,1]] },
    // 8
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[1,2]] },
    // 9
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[7,2]] },
    // 10
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[8,2]] },
    // 11
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[10,2]] },
    // 12
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[13,2]] },
    // 13
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[14,2]] },
    // 14
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[4,1]] },
    // 15
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[15,2]] },
    // 16
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[16,2]] },
    // 17
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[21,2]] },
    // 18
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[27,2]] },
    // 19
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[30,2]] },
    // 20
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[33,2]] },
    // 21
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[35,2]] },
    // 22
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[39,2]] },
    // 23
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[40,2]] },
    // 24
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[41,2]] },
    // 25
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[45,2]] },
    // 26
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[57,2]] },
    // 27
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[60,2]] },
    // 28
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[66,2]] },
    // 29
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[74,1]] },
    // 30
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[68,2]] },
    // 31
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[69,2]] },
    // 32
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[73,2]] },
    // 33
    { hint: "Row 3 already has its stars.",
      set: [[22,2],[25,2]] },
    // 34
    { hint: "Column 1 needs more stars, and only these cells are left.",
      set: [[54,1],[63,1]] },
    // 35
    { hint: "This arrow already points at its star.",
      set: [[38,2],[46,2]] },
    // 36
    { hint: "This arrow already points at its star.",
      set: [[47,2],[55,2]] },
    // 37
    { hint: "Row 7 already has its stars.",
      set: [[59,2]] },
    // 38
    { hint: "Column 8 needs more stars, and only these cells are left.",
      set: [[43,1],[52,1],[70,1]] },
    // 39
    { hint: "This arrow already points at its star.",
      set: [[53,2]] },
    // 40
    { hint: "This arrow already points at its star.",
      set: [[67,2],[71,2]] },
    // 41
    { hint: "This arrow already points at its star.",
      set: [[44,2]] },
    // 42
    { hint: "Column 5 needs more stars, and only these cells are left.",
      set: [[49,1]] },
    // 43
    { hint: "This arrow already points at its star.",
      set: [[17,2]] },
    // 44
    { hint: "Row 2 needs more stars, and only these cells are left.",
      set: [[11,1]] },
    // 45
    { hint: "This arrow already points at its star.",
      set: [[2,2]] },
    // 46
    { hint: "Row 1 needs more stars, and only these cells are left.",
      set: [[5,1]] },
    // 47
    { hint: "This arrow already points at its star.",
      set: [[29,2]] },
    // 48
    { hint: "Row 4 needs more stars, and only these cells are left.",
      set: [[32,1]] },
    // 49
    { hint: "This arrow already points at its star.",
      set: [[50,2],[77,2]] },
    // 50
    { hint: "Row 6 already has its stars.",
      set: [[48,2],[51,2]] },
    // 51
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[75,1]] },
    // 52
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[78,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

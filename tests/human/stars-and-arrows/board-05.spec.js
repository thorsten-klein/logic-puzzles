// Stars and Arrows, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6MTAsImEiOiIuLjcuLi42Li4uLi4uLi4uLjIuLi4yNS4uLi4uLi4uLi4uLi4uLi4yNzUuLi4uLi4wLi4uNS4uMjQuNTEuNy4uLjMuLi4uLjYuLjUuMTMuLi41Li4uMy4uLi4uLi4uMi4uLi4uIiwiciI6IjMsMSwzLDEsNCwxLDIsMiwzLDMiLCJjIjoiMywyLDEsNCwxLDEsMiw1LDIsMiJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[20,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[49,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[80,1]] },
    // 4
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[0,2]] },
    // 5
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[3,2]] },
    // 6
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[12,2]] },
    // 7
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[13,2]] },
    // 8
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[4,1]] },
    // 9
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[14,2]] },
    // 10
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[15,2]] },
    // 11
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[16,2]] },
    // 12
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[18,2]] },
    // 13
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[19,2]] },
    // 14
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[23,2]] },
    // 15
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[24,2]] },
    // 16
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[26,2]] },
    // 17
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[32,2]] },
    // 18
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[5,1]] },
    // 19
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[33,2]] },
    // 20
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[34,2]] },
    // 21
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[35,2]] },
    // 22
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[36,2]] },
    // 23
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[38,2]] },
    // 24
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[44,2]] },
    // 25
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[45,2]] },
    // 26
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[1,1]] },
    // 27
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[51,2]] },
    // 28
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[54,2]] },
    // 29
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[64,2]] },
    // 30
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[68,2]] },
    // 31
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[69,2]] },
    // 32
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[70,2]] },
    // 33
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[72,2]] },
    // 34
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[83,1]] },
    // 35
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[75,2]] },
    // 36
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[79,2]] },
    // 37
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[78,1]] },
    // 38
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[82,2]] },
    // 39
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[86,2]] },
    // 40
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[96,1]] },
    // 41
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[89,2]] },
    // 42
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[99,1]] },
    // 43
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[97,2]] },
    // 44
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[98,2]] },
    // 45
    { hint: "Row 1 already has its stars.",
      set: [[7,2],[8,2],[9,2]] },
    // 46
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[28,1]] },
    // 47
    { hint: "Row 8 needs more stars, and only these cells are left.",
      set: [[73,1]] },
    // 48
    { hint: "This arrow already points at its star.",
      set: [[62,2],[84,2],[95,2]] },
    // 49
    { hint: "Column 6 already has its stars.",
      set: [[25,2]] },
    // 50
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[43,1]] },
    // 51
    { hint: "Column 9 already has its stars.",
      set: [[88,2]] },
    // 52
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[87,1]] },
    // 53
    { hint: "Column 10 already has its stars.",
      set: [[29,2]] },
    // 54
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[47,1]] },
    // 55
    { hint: "Row 3 needs more stars, and only these cells are left.",
      set: [[27,1]] },
    // 56
    { hint: "This arrow already points at its star.",
      set: [[63,2]] },
    // 57
    { hint: "Suppose H6 is a star.\nThen A6 and D6 are empty cells, since row 6 already has its stars.\nNow a rule is broken at F6: This arrow needs a star, and only this cell is left on its line. So H6 is an empty cell.",
      set: [[57,2]] },
    // 58
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[46,1]] },
    // 59
    { hint: "Row 5 already has its stars.",
      set: [[42,2]] },
    // 60
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[60,1]] },
    // 61
    { hint: "Column 1 already has its stars.",
      set: [[10,2],[30,2],[50,2],[90,2]] },
    // 62
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[11,1]] },
    // 63
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[53,1]] },
    // 64
    { hint: "Column 2 already has its stars.",
      set: [[31,2],[91,2]] },
    // 65
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[37,1]] },
    // 66
    { hint: "Column 3 needs more stars, and only these cells are left.",
      set: [[92,1]] },
    // 67
    { hint: "This arrow already points at its star.",
      set: [[93,2]] },
    // 68
    { hint: "Column 7 already has its stars.",
      set: [[66,2]] },
    // 69
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[67,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Stars and Arrows, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('stars-and-arrows', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic3RhcnMtYW5kLWFycm93cyIsImQiOnsibiI6MTAsImEiOiIuLi43Li4uLi4uLi4wLi4uLi4uLi4uLi4uLi4uLjQuLi4uLjUuMy4uLi41Li40Li4zLi4uMy4uNS43Li4uLi4uMi43Li4uLjAuLi4uLjIuLi4xNzYzLi4uLi4wLi4uLi4uLjQuIiwiciI6IjIsMiwxLDIsMiwyLDIsMiwyLDQiLCJjIjoiMSwyLDMsNCwxLDEsMSwzLDAsNSJ9fQ',
  steps: [
    // 1
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[2,1]] },
    // 2
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[49,1]] },
    // 3
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[91,1]] },
    // 4
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[93,1]] },
    // 5
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[92,1]] },
    // 6
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[1,2]] },
    // 7
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[4,2]] },
    // 8
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[5,2]] },
    // 9
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[9,2]] },
    // 10
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[10,2]] },
    // 11
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[13,2]] },
    // 12
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[16,2]] },
    // 13
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[21,2]] },
    // 14
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[22,2]] },
    // 15
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[27,2]] },
    // 16
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[44,2]] },
    // 17
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[54,2]] },
    // 18
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[58,2]] },
    // 19
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[60,2]] },
    // 20
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[61,2]] },
    // 21
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[67,2]] },
    // 22
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[70,2]] },
    // 23
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[76,2]] },
    // 24
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[78,2]] },
    // 25
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[87,2]] },
    // 26
    { hint: "Two arrows point at this cell, so it can not hold a star.",
      set: [[88,2]] },
    // 27
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[99,1]] },
    // 28
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[94,2]] },
    // 29
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[95,2]] },
    // 30
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[96,2]] },
    // 31
    { hint: "No arrow points at this cell, so it can not hold a star.",
      set: [[97,2]] },
    // 32
    { hint: "Column 8 needs more stars, and only these cells are left.",
      set: [[7,1],[17,1],[47,1]] },
    // 33
    { hint: "This arrow already points at its star.",
      set: [[14,2],[25,2],[36,2],[69,2]] },
    // 34
    { hint: "This arrow already points at its star.",
      set: [[18,2]] },
    // 35
    { hint: "This arrow already points at its star.",
      set: [[26,2],[8,2]] },
    // 36
    { hint: "Row 1 already has its stars.",
      set: [[0,2],[6,2]] },
    // 37
    { hint: "Row 5 already has its stars.",
      set: [[40,2],[41,2],[43,2],[46,2]] },
    // 38
    { hint: "Column 9 already has its stars.",
      set: [[28,2],[38,2],[68,2]] },
    // 39
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[39,1]] },
    // 40
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[19,1]] },
    // 41
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[79,1]] },
    // 42
    { hint: "Row 2 already has its stars.",
      set: [[11,2],[15,2]] },
    // 43
    { hint: "Column 10 already has its stars.",
      set: [[59,2],[89,2]] },
    // 44
    { hint: "Suppose A9 is an empty cell.\nThen F9 and G9 are stars, since row 9 needs more stars, and only these cells are left.\nThen F7 and F8 are empty cells, since column 6 already has its stars.\nThen G6 is an empty cell, since column 7 already has its stars.\nThen D6 is a star, since the arrow at C6 needs a star, and only this cell is left on its line.\nNow a rule is broken at E9: This arrow already points at its star.\nThat is not possible, so A9 must be a star.",
      set: [[80,1]] },
    // 45
    { hint: "This arrow already points at its star.",
      set: [[50,2],[30,2],[20,2]] },
    // 46
    { hint: "Suppose E3 is a star.\nThen D4 is an empty cell, since the arrow at C5 already points at its star.\nThen D3 is an empty cell, since row 3 already has its stars.\nThen D6, D7 and D8 are stars, since column 4 needs more stars, and only these cells are left.\nThen E4 and E8 are empty cells, since column 5 already has its stars.\nNow a rule is broken at F5: This arrow already points at its star.\nThat is not possible, so E3 must be an empty cell.",
      set: [[24,2]] },
    // 47
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[33,1]] },
    // 48
    { hint: "Row 3 needs more stars, and only these cells are left.",
      set: [[23,1]] },
    // 49
    { hint: "This arrow already points at its star.",
      set: [[34,2]] },
    // 50
    { hint: "Row 4 already has its stars.",
      set: [[31,2],[32,2]] },
    // 51
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[51,1]] },
    // 52
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[65,1]] },
    // 53
    { hint: "Column 5 needs more stars, and only these cells are left.",
      set: [[74,1]] },
    // 54
    { hint: "This arrow already points at its star.",
      set: [[75,2],[73,2],[72,2]] },
    // 55
    { hint: "Column 3 needs more stars, and only these cells are left.",
      set: [[62,1]] },
    // 56
    { hint: "This arrow already points at its star.",
      set: [[63,2]] },
    // 57
    { hint: "Column 4 needs more stars, and only these cells are left.",
      set: [[53,1]] },
    // 58
    { hint: "This arrow already points at its star.",
      set: [[56,2]] },
    // 59
    { hint: "Column 6 already has its stars.",
      set: [[85,2]] },
    // 60
    { hint: "This arrow needs a star, and only this cell is left on its line.",
      set: [[86,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

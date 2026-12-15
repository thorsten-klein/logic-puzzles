// Snake, board 02 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 2, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjgsInAiOltbNCw3XSxbNCw2XSxbNCw1XSxbMyw1XSxbMiw1XSxbMiw0XSxbMiwzXSxbMywzXSxbMywyXSxbNCwyXSxbNSwyXSxbNSwzXSxbNiwzXSxbNywzXSxbNywyXSxbNywxXSxbNywwXSxbNiwwXSxbNSwwXSxbNCwwXSxbMywwXSxbMiwwXSxbMSwwXSxbMCwwXSxbMCwxXSxbMCwyXSxbMCwzXSxbMCw0XSxbMCw1XSxbMCw2XSxbMCw3XSxbMSw3XV19fQ',
  steps: [
    // 1
    { hint: "Fill this cell. Row 1 needs 8 more filled cells, and exactly 8 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[0,1]] },
    // 2
    { hint: "Fill this cell. Row 1 needs 7 more filled cells, and exactly 7 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[1,1]] },
    // 3
    { hint: "Fill this cell. Row 1 needs 6 more filled cells, and exactly 6 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[2,1]] },
    // 4
    { hint: "Fill this cell. Row 1 needs 5 more filled cells, and exactly 5 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[3,1]] },
    // 5
    { hint: "Fill this cell. Row 1 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[4,1]] },
    // 6
    { hint: "Fill this cell. Row 1 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[5,1]] },
    // 7
    { hint: "Fill this cell. Row 1 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[6,1]] },
    // 8
    { hint: "Fill this cell. Row 1 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[7,1]] },
    // 9
    { hint: "Fill this cell. Column 1 needs 7 more filled cells, and exactly 7 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[8,1]] },
    // 10
    { hint: "Mark this cell with X. Row 2 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[9,2]] },
    // 11
    { hint: "Mark this cell with X. Row 2 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[10,2]] },
    // 12
    { hint: "Mark this cell with X. Row 2 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[11,2]] },
    // 13
    { hint: "Mark this cell with X. Row 2 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[12,2]] },
    // 14
    { hint: "Mark this cell with X. Row 2 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[13,2]] },
    // 15
    { hint: "Mark this cell with X. Row 2 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[14,2]] },
    // 16
    { hint: "Fill this cell. Column 1 needs 6 more filled cells, and exactly 6 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[16,1]] },
    // 17
    { hint: "Fill this cell. Column 1 needs 5 more filled cells, and exactly 5 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[24,1]] },
    // 18
    { hint: "Fill this cell. Column 1 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[32,1]] },
    // 19
    { hint: "Fill this cell. Column 1 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[40,1]] },
    // 20
    { hint: "Fill this cell. Column 1 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[48,1]] },
    // 21
    { hint: "Fill this cell. Column 1 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[56,1]] },
    // 22
    { hint: "Mark this cell with X. Column 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[23,2]] },
    // 23
    { hint: "Mark this cell with X. Column 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[31,2]] },
    // 24
    { hint: "Mark this cell with X. Column 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[47,2]] },
    // 25
    { hint: "Mark this cell with X. Column 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[55,2]] },
    // 26
    { hint: "Mark this cell with X. Column 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[63,2]] },
    // 27
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[17,2]] },
    // 28
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[22,2]] },
    // 29
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[25,2]] },
    // 30
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[33,2]] },
    // 31
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[41,2]] },
    // 32
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[49,2]] },
    // 33
    { hint: "Fill this cell. Column 2 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[57,1]] },
    // 34
    { hint: "Fill this cell. The head needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[38,1]] },
    // 35
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[30,2]] },
    // 36
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[46,2]] },
    // 37
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[54,2]] },
    // 38
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[62,2]] },
    // 39
    { hint: "Fill this cell. The filled cell at G5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[37,1]] },
    // 40
    { hint: "Fill this cell. The filled cell at B8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[58,1]] },
    // 41
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: C3 gets filled because every undecided cell in its row or column must be filled; D3 gets filled because every undecided cell in its row or column must be filled; E3 gets filled because every undecided cell in its row or column must be filled; E4 gets X-marked because a structural rule forces it; E5 gets X-marked because a structural rule forces it; E6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[21,1]] },
    // 42
    { hint: "Fill this cell. The filled cell at F3 needs 2 more snake connections, and only 2 legal neighbours remain — so this cell must continue the snake.",
      set: [[29,1]] },
    // 43
    { hint: "Mark this cell with X. Column 6 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[45,2]] },
    // 44
    { hint: "Mark this cell with X. Column 6 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[53,2]] },
    // 45
    { hint: "Mark this cell with X. Column 6 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[61,2]] },
    // 46
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[28,2]] },
    // 47
    { hint: "Fill this cell. Row 4 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[26,1]] },
    // 48
    { hint: "Fill this cell. Row 4 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[27,1]] },
    // 49
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[36,2]] },
    // 50
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[44,2]] },
    // 51
    { hint: "Fill this cell. Row 6 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[42,1]] },
    // 52
    { hint: "Fill this cell. Row 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[43,1]] },
    // 53
    { hint: "Fill this cell. The filled cell at F3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[20,1]] },
    // 54
    { hint: "Mark this cell with X. Column 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[52,2]] },
    // 55
    { hint: "Mark this cell with X. Column 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[60,2]] },
    // 56
    { hint: "Fill this cell. Row 8 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[59,1]] },
    // 57
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[50,2]] },
    // 58
    { hint: "Fill this cell. Row 7 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[51,1]] },
    // 59
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[35,2]] },
    // 60
    { hint: "Fill this cell. Row 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[34,1]] },
    // 61
    { hint: "Mark this cell with X. Column 3 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[18,2]] },
    // 62
    { hint: "Fill this cell. Row 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

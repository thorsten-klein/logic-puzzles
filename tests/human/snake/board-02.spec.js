// Snake, board 02 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 2, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjgsInAiOltbNywzXSxbNiwzXSxbNSwzXSxbNSw0XSxbNCw0XSxbNCw1XSxbMyw1XSxbMiw1XSxbMiw0XSxbMiwzXSxbMiwyXSxbMywyXSxbMywxXSxbMywwXSxbMiwwXSxbMSwwXSxbMCwwXSxbMCwxXSxbMCwyXSxbMCwzXSxbMCw0XSxbMCw1XSxbMCw2XSxbMCw3XSxbMSw3XSxbMiw3XSxbMyw3XSxbNCw3XSxbNSw3XSxbNiw3XSxbNyw3XSxbNyw2XV19fQ',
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
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[14,2]] },
    // 10
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[22,2]] },
    // 11
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[30,2]] },
    // 12
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[38,2]] },
    // 13
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[46,2]] },
    // 14
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[54,2]] },
    // 15
    { hint: "Fill this cell. Column 8 needs 7 more filled cells, and exactly 7 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[15,1]] },
    // 16
    { hint: "Fill this cell. Column 8 needs 6 more filled cells, and exactly 6 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[23,1]] },
    // 17
    { hint: "Fill this cell. Column 8 needs 5 more filled cells, and exactly 5 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[31,1]] },
    // 18
    { hint: "Fill this cell. Column 8 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[39,1]] },
    // 19
    { hint: "Fill this cell. Column 8 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[47,1]] },
    // 20
    { hint: "Fill this cell. Column 8 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[55,1]] },
    // 21
    { hint: "Fill this cell. Column 8 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[63,1]] },
    // 22
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[56,2]] },
    // 23
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[57,2]] },
    // 24
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[58,2]] },
    // 25
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[60,2]] },
    // 26
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[61,2]] },
    // 27
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[9,2]] },
    // 28
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[10,2]] },
    // 29
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[11,2]] },
    // 30
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[12,2]] },
    // 31
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[13,2]] },
    // 32
    { hint: "Fill this cell. Row 2 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[8,1]] },
    // 33
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[53,2]] },
    // 34
    { hint: "Fill this cell. The filled cell at A2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[16,1]] },
    // 35
    { hint: "Fill this cell. The head needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[51,1]] },
    // 36
    { hint: "Mark this cell with X. Row 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[48,2]] },
    // 37
    { hint: "Mark this cell with X. Row 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[49,2]] },
    // 38
    { hint: "Mark this cell with X. Row 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[50,2]] },
    // 39
    { hint: "Mark this cell with X. Row 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[52,2]] },
    // 40
    { hint: "Fill this cell. The filled cell at D7 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[43,1]] },
    // 41
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: D3 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; C6 gets X-marked because an adjacent snake cell is already at its max connections; E6 gets X-marked because an adjacent snake cell is already at its max connections; B3 gets filled because every undecided cell in its row or column must be filled; C3 gets filled because every undecided cell in its row or column must be filled; … and a few more like that; but then Row 4 would need 2 more filled cells but only 0 would remain undecided. So this cell must be empty.",
      set: [[35,2]] },
    // 42
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A6 gets X-marked because a structural rule forces it; B6 gets X-marked because a structural rule forces it; E6 gets X-marked because a structural rule forces it; F6 gets X-marked because a structural rule forces it; E3 gets filled because every undecided cell in its row or column must be filled; E4 gets filled because every undecided cell in its row or column must be filled; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[42,2]] },
    // 43
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[34,2]] },
    // 44
    { hint: "Fill this cell. Column 3 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[18,1]] },
    // 45
    { hint: "Fill this cell. Column 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[26,1]] },
    // 46
    { hint: "Fill this cell. The filled cell at D6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[44,1]] },
    // 47
    { hint: "Mark this cell with X. Row 6 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[40,2]] },
    // 48
    { hint: "Mark this cell with X. Row 6 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[41,2]] },
    // 49
    { hint: "Mark this cell with X. Row 6 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[45,2]] },
    // 50
    { hint: "Fill this cell. Column 6 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[21,1]] },
    // 51
    { hint: "Fill this cell. Column 6 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[29,1]] },
    // 52
    { hint: "Fill this cell. Column 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[37,1]] },
    // 53
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[28,2]] },
    // 54
    { hint: "Fill this cell. Column 5 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[20,1]] },
    // 55
    { hint: "Fill this cell. Column 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[36,1]] },
    // 56
    { hint: "Mark this cell with X. Row 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[32,2]] },
    // 57
    { hint: "Mark this cell with X. Row 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[33,2]] },
    // 58
    { hint: "Fill this cell. Column 1 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[24,1]] },
    // 59
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[17,2]] },
    // 60
    { hint: "Fill this cell. Row 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[19,1]] },
    // 61
    { hint: "Fill this cell. Column 2 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

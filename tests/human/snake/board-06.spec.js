// Snake, board 06 (size 8, Snake may not touch itself (classic rule)), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 6, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjgsInAiOltbNiw0XSxbNiw1XSxbNiw2XSxbNyw2XSxbNyw3XSxbNiw3XSxbNSw3XSxbNCw3XSxbNCw2XSxbNCw1XSxbNCw0XSxbMyw0XSxbMyw1XSxbMyw2XSxbMyw3XSxbMiw3XSxbMSw3XSxbMCw3XSxbMCw2XSxbMCw1XSxbMSw1XSxbMSw0XSxbMiw0XV0sInQiOjB9fQ',
  steps: [
    // 1
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[0,2]] },
    // 2
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[8,2]] },
    // 3
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[16,2]] },
    // 4
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[24,2]] },
    // 5
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[32,2]] },
    // 6
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[40,2]] },
    // 7
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[48,2]] },
    // 8
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[56,2]] },
    // 9
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[1,2]] },
    // 10
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[9,2]] },
    // 11
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[17,2]] },
    // 12
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[25,2]] },
    // 13
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[33,2]] },
    // 14
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[41,2]] },
    // 15
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[49,2]] },
    // 16
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[57,2]] },
    // 17
    { hint: "Mark this cell with X. Column 3 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[2,2]] },
    // 18
    { hint: "Mark this cell with X. Column 3 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[10,2]] },
    // 19
    { hint: "Mark this cell with X. Column 3 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[18,2]] },
    // 20
    { hint: "Mark this cell with X. Column 3 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[26,2]] },
    // 21
    { hint: "Mark this cell with X. Column 3 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[34,2]] },
    // 22
    { hint: "Mark this cell with X. Column 3 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[42,2]] },
    // 23
    { hint: "Mark this cell with X. Column 3 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[50,2]] },
    // 24
    { hint: "Mark this cell with X. Column 3 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[58,2]] },
    // 25
    { hint: "Mark this cell with X. Column 4 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[3,2]] },
    // 26
    { hint: "Mark this cell with X. Column 4 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[11,2]] },
    // 27
    { hint: "Mark this cell with X. Column 4 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[19,2]] },
    // 28
    { hint: "Mark this cell with X. Column 4 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[27,2]] },
    // 29
    { hint: "Fill this cell. Row 4 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[28,1]] },
    // 30
    { hint: "Fill this cell. Row 4 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[29,1]] },
    // 31
    { hint: "Fill this cell. Row 4 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[30,1]] },
    // 32
    { hint: "Fill this cell. Row 4 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[31,1]] },
    // 33
    { hint: "Mark this cell with X. Column 4 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[35,2]] },
    // 34
    { hint: "Fill this cell. Row 5 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[36,1]] },
    // 35
    { hint: "Fill this cell. Row 5 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[37,1]] },
    // 36
    { hint: "Fill this cell. Row 5 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[38,1]] },
    // 37
    { hint: "Fill this cell. Row 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[39,1]] },
    // 38
    { hint: "Mark this cell with X. Column 4 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[43,2]] },
    // 39
    { hint: "Mark this cell with X. Column 4 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[51,2]] },
    // 40
    { hint: "Fill this cell. Row 7 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[53,1]] },
    // 41
    { hint: "Fill this cell. Row 7 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[54,1]] },
    // 42
    { hint: "Fill this cell. Row 7 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[55,1]] },
    // 43
    { hint: "Mark this cell with X. Column 4 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[59,2]] },
    // 44
    { hint: "Fill this cell. Column 8 needs 5 more filled cells, and exactly 5 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[7,1]] },
    // 45
    { hint: "Fill this cell. Column 8 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[15,1]] },
    // 46
    { hint: "Fill this cell. Column 8 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[23,1]] },
    // 47
    { hint: "Mark this cell with X. Row 3 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[21,2]] },
    // 48
    { hint: "Mark this cell with X. Row 3 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[22,2]] },
    // 49
    { hint: "Fill this cell. Column 8 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[47,1]] },
    // 50
    { hint: "Mark this cell with X. Row 6 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[44,2]] },
    // 51
    { hint: "Mark this cell with X. Row 6 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[45,2]] },
    // 52
    { hint: "Mark this cell with X. Row 6 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[46,2]] },
    // 53
    { hint: "Fill this cell. Column 8 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[63,1]] },
    // 54
    { hint: "Fill this cell. The filled cell at H1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[6,1]] },
    // 55
    { hint: "Fill this cell. The filled cell at H8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[62,1]] },
    // 56
    { hint: "Mark this cell with X. Row 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[60,2]] },
    // 57
    { hint: "Mark this cell with X. Row 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[61,2]] },
    // 58
    { hint: "Fill this cell. Column 6 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[5,1]] },
    // 59
    { hint: "Mark this cell with X. Row 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[4,2]] },
    // 60
    { hint: "Fill this cell. Column 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[12,1]] },
    // 61
    { hint: "Fill this cell. Column 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

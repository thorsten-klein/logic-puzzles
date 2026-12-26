// Snake, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjUsInAiOltbMCw0XSxbMSw0XSxbMiw0XSxbMyw0XSxbMywzXSxbNCwzXSxbNCwyXSxbNCwxXSxbMywxXSxbMiwxXSxbMSwxXSxbMSwwXSxbMCwwXV19fQ',
  steps: [
    // 1
    { hint: "Mark this cell with X. Row 1 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[1,2]] },
    // 2
    { hint: "Mark this cell with X. Row 1 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[2,2]] },
    // 3
    { hint: "Mark this cell with X. Row 1 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[3,2]] },
    // 4
    { hint: "Fill this cell. Column 2 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[6,1]] },
    // 5
    { hint: "Fill this cell. Column 2 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[11,1]] },
    // 6
    { hint: "Fill this cell. Column 2 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[16,1]] },
    // 7
    { hint: "Fill this cell. Column 2 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[21,1]] },
    // 8
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[10,2]] },
    // 9
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[12,2]] },
    // 10
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[15,2]] },
    // 11
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[17,2]] },
    // 12
    { hint: "Fill this cell. Row 4 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[18,1]] },
    // 13
    { hint: "Fill this cell. Row 4 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[19,1]] },
    // 14
    { hint: "Fill this cell. The tail needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[5,1]] },
    // 15
    { hint: "Mark this cell with X. Column 1 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[20,2]] },
    // 16
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[7,2]] },
    // 17
    { hint: "Fill this cell. Column 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[22,1]] },
    // 18
    { hint: "Fill this cell. The head needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[9,1]] },
    // 19
    { hint: "Mark this cell with X. Row 2 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[8,2]] },
    // 20
    { hint: "Fill this cell. The filled cell at E2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[14,1]] },
    // 21
    { hint: "Mark this cell with X. Row 3 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[13,2]] },
    // 22
    { hint: "Fill this cell. Column 4 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

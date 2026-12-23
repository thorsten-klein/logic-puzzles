// Snake, board 06 (size 8, Snake may not touch itself (classic rule)), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 6, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjgsInAiOltbNywzXSxbNyw0XSxbNyw1XSxbNyw2XSxbNiw2XSxbNiw1XSxbNSw1XSxbNSw0XSxbNCw0XSxbNCw1XSxbMyw1XSxbMyw2XSxbMiw2XSxbMiw3XSxbMSw3XSxbMSw2XSxbMCw2XSxbMCw1XSxbMCw0XSxbMSw0XSxbMiw0XSxbMiwzXSxbMSwzXV0sInQiOjB9fQ',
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
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: D3 gets X-marked; D4 gets X-marked; D5 gets X-marked; D6 gets X-marked; D7 gets X-marked; E1 gets filled; … and 5 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[3,2]] },
    // 26
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: F2 gets filled because every undecided cell in its row or column must be filled; G2 gets filled because every undecided cell in its row or column must be filled; H2 gets filled because every undecided cell in its row or column must be filled; E1 gets X-marked because a structural rule forces it; D3 gets filled because the snake has only one legal way to extend here; F1 gets filled because every undecided cell in its row or column must be filled; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[12,1]] },
    // 27
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules force: E3 gets filled; F3 gets filled; G3 gets filled; H3 gets filled; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[19,1]] },
    // 28
    { hint: "Mark this cell with X. Column 4 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[27,2]] },
    // 29
    { hint: "Mark this cell with X. Column 4 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[35,2]] },
    // 30
    { hint: "Mark this cell with X. Column 4 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[43,2]] },
    // 31
    { hint: "Mark this cell with X. Column 4 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[51,2]] },
    // 32
    { hint: "Fill this cell. The filled cell at D3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[20,1]] },
    // 33
    { hint: "Fill this cell. The head needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[60,1]] },
    // 34
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: F1 gets filled because every undecided cell in its row or column must be filled; G1 gets filled because every undecided cell in its row or column must be filled; H1 gets filled because every undecided cell in its row or column must be filled; F2 gets filled because the snake has only one legal way to extend here; H2 gets filled because the snake has only one legal way to extend here; G2 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[4,1]] },
    // 35
    { hint: "Fill this cell. The filled cell at E1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[5,1]] },
    // 36
    { hint: "Mark this cell with X. Suppose this cell were filled. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[13,2]] },
    // 37
    { hint: "Fill this cell. Row 2 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[14,1]] },
    // 38
    { hint: "Fill this cell. Row 2 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[15,1]] },
    // 39
    { hint: "Fill this cell. The filled cell at F1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[6,1]] },
    // 40
    { hint: "Mark this cell with X. Row 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[7,2]] },
    // 41
    { hint: "Fill this cell. The filled cell at H2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[23,1]] },
    // 42
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[31,2]] },
    // 43
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[39,2]] },
    // 44
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[47,2]] },
    // 45
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[55,2]] },
    // 46
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[63,2]] },
    // 47
    { hint: "Fill this cell. Row 8 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[61,1]] },
    // 48
    { hint: "Fill this cell. Row 8 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[62,1]] },
    // 49
    { hint: "Fill this cell. The filled cell at H3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[22,1]] },
    // 50
    { hint: "Mark this cell with X. Row 3 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[21,2]] },
    // 51
    { hint: "Fill this cell. Column 6 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[29,1]] },
    // 52
    { hint: "Fill this cell. Column 6 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[37,1]] },
    // 53
    { hint: "Fill this cell. Column 6 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[45,1]] },
    // 54
    { hint: "Fill this cell. Column 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[53,1]] },
    // 55
    { hint: "Fill this cell. The filled cell at G8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[54,1]] },
    // 56
    { hint: "Mark this cell with X. Row 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[52,2]] },
    // 57
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: G4 gets X-marked; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[28,2]] },
    // 58
    { hint: "Fill this cell. Row 4 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[30,1]] },
    // 59
    { hint: "Fill this cell. Column 5 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[36,1]] },
    // 60
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[38,2]] },
    // 61
    { hint: "Fill this cell. Column 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

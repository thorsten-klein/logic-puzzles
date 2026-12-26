// Snake, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjEwLCJwIjpbWzYsNl0sWzYsN10sWzcsN10sWzgsN10sWzgsOF0sWzgsOV0sWzcsOV0sWzYsOV0sWzUsOV0sWzQsOV0sWzQsOF0sWzQsN10sWzQsNl0sWzQsNV0sWzQsNF0sWzQsM10sWzUsM10sWzUsMl0sWzYsMl0sWzYsMV0sWzYsMF0sWzUsMF0sWzQsMF0sWzMsMF0sWzIsMF0sWzIsMV0sWzEsMV0sWzEsMl0sWzAsMl0sWzAsM10sWzAsNF0sWzAsNV0sWzEsNV0sWzIsNV0sWzIsNl0sWzIsN10sWzEsN10sWzAsN10sWzAsOF0sWzAsOV0sWzEsOV0sWzIsOV1dfX0',
  steps: [
    // 1
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[90,2]] },
    // 2
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[91,2]] },
    // 3
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[92,2]] },
    // 4
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[93,2]] },
    // 5
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[94,2]] },
    // 6
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[95,2]] },
    // 7
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[96,2]] },
    // 8
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[97,2]] },
    // 9
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[98,2]] },
    // 10
    { hint: "Mark this cell with X. Row 10 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[99,2]] },
    // 11
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: J1 gets filled because every undecided cell in its row or column must be filled; J4 gets filled because every undecided cell in its row or column must be filled; J5 gets filled because every undecided cell in its row or column must be filled; J6 gets filled because every undecided cell in its row or column must be filled; J7 gets filled because every undecided cell in its row or column must be filled; J8 gets filled because every undecided cell in its row or column must be filled; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[19,1]] },
    // 12
    { hint: "Mark this cell with X. The tail already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[28,2]] },
    // 13
    { hint: "Mark this cell with X. The tail already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[39,2]] },
    // 14
    { hint: "Fill this cell. Column 10 needs 6 more filled cells, and exactly 6 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[9,1]] },
    // 15
    { hint: "Fill this cell. Column 10 needs 5 more filled cells, and exactly 5 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[49,1]] },
    // 16
    { hint: "Fill this cell. Column 10 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[59,1]] },
    // 17
    { hint: "Fill this cell. Column 10 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[69,1]] },
    // 18
    { hint: "Fill this cell. Column 10 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[79,1]] },
    // 19
    { hint: "Fill this cell. Column 10 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[89,1]] },
    // 20
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[18,2]] },
    // 21
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[38,2]] },
    // 22
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[58,2]] },
    // 23
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[68,2]] },
    // 24
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[78,2]] },
    // 25
    { hint: "Fill this cell. Column 9 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[8,1]] },
    // 26
    { hint: "Fill this cell. Column 9 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[48,1]] },
    // 27
    { hint: "Fill this cell. Column 9 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[88,1]] },
    // 28
    { hint: "Fill this cell. The filled cell at I1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[7,1]] },
    // 29
    { hint: "Fill this cell. The filled cell at I5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[47,1]] },
    // 30
    { hint: "Fill this cell. The filled cell at I9 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[87,1]] },
    // 31
    { hint: "Mark this cell with X. Row 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[80,2]] },
    // 32
    { hint: "Mark this cell with X. Row 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[81,2]] },
    // 33
    { hint: "Mark this cell with X. Row 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[82,2]] },
    // 34
    { hint: "Mark this cell with X. Row 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[83,2]] },
    // 35
    { hint: "Mark this cell with X. Row 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[84,2]] },
    // 36
    { hint: "Mark this cell with X. Row 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[85,2]] },
    // 37
    { hint: "Mark this cell with X. Row 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[86,2]] },
    // 38
    { hint: "Fill this cell. The filled cell at H9 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[77,1]] },
    // 39
    { hint: "Mark this cell with X. Row 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[70,2]] },
    // 40
    { hint: "Mark this cell with X. Row 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[71,2]] },
    // 41
    { hint: "Mark this cell with X. Row 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[72,2]] },
    // 42
    { hint: "Mark this cell with X. Row 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[73,2]] },
    // 43
    { hint: "Mark this cell with X. Row 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[74,2]] },
    // 44
    { hint: "Mark this cell with X. Row 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[75,2]] },
    // 45
    { hint: "Mark this cell with X. Row 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[76,2]] },
    // 46
    { hint: "Fill this cell. The filled cell at H8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[67,1]] },
    // 47
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[56,2]] },
    // 48
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[57,2]] },
    // 49
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[65,2]] },
    // 50
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[55,2]] },
    // 51
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: H2 gets filled because every undecided cell in its row or column must be filled; H4 gets filled because every undecided cell in its row or column must be filled; A4 gets X-marked because a structural rule forces it; B4 gets X-marked because a structural rule forces it; C4 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[27,1]] },
    // 52
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules first force: H4 gets filled; A4 gets X-marked; B4 gets X-marked; … plus a few more; Now look at cell A1 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, Column 2 ends up with 4 filled cells when its clue only allows 3. Both options for (1, 1) fail — so the original assumption is wrong, and this cell must be part of the snake.",
      set: [[46,1]] },
    // 53
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[37,2]] },
    // 54
    { hint: "Fill this cell. Column 8 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[17,1]] },
    // 55
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[6,2]] },
    // 56
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[16,2]] },
    // 57
    { hint: "Fill this cell. The filled cell at H3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[26,1]] },
    // 58
    { hint: "Mark this cell with X. Column 7 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[36,2]] },
    // 59
    { hint: "Fill this cell. The filled cell at G3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[25,1]] },
    // 60
    { hint: "Fill this cell. The filled cell at G5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[45,1]] },
    // 61
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: E6 gets filled because the snake has only one legal way to extend here; D7 gets filled because the snake has only one legal way to extend here; E1 gets X-marked because a structural rule forces it; E2 gets X-marked because a structural rule forces it; E3 gets X-marked because a structural rule forces it; E4 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[64,2]] },
    // 62
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: E5 gets filled; D6 gets filled; E1 gets X-marked; … plus a few more; Now look at cell D7 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (7, 4) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[54,2]] },
    // 63
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: D6 gets filled because the snake has only one legal way to extend here; C7 gets filled because the snake has only one legal way to extend here; C6 gets X-marked because filling it would close a 2×2 block; D5 gets filled because the snake has only one legal way to extend here; B7 gets filled because the snake has only one legal way to extend here; A6 gets filled because every undecided cell in its row or column must be filled; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[63,2]] },
    // 64
    { hint: "Fill this cell. Row 7 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[60,1]] },
    // 65
    { hint: "Fill this cell. Row 7 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[61,1]] },
    // 66
    { hint: "Fill this cell. Row 7 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[62,1]] },
    // 67
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[51,2]] },
    // 68
    { hint: "Fill this cell. Row 6 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[50,1]] },
    // 69
    { hint: "Fill this cell. Row 6 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[52,1]] },
    // 70
    { hint: "Fill this cell. Row 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[53,1]] },
    // 71
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[42,2]] },
    // 72
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[41,2]] },
    // 73
    { hint: "Fill this cell. Row 5 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[40,1]] },
    // 74
    { hint: "Fill this cell. Row 5 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[43,1]] },
    // 75
    { hint: "Fill this cell. Row 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[44,1]] },
    // 76
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[33,2]] },
    // 77
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[32,2]] },
    // 78
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[34,2]] },
    // 79
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[35,2]] },
    // 80
    { hint: "Fill this cell. Column 6 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[5,1]] },
    // 81
    { hint: "Fill this cell. Column 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[15,1]] },
    // 82
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[14,2]] },
    // 83
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[24,2]] },
    // 84
    { hint: "Fill this cell. Column 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[4,1]] },
    // 85
    { hint: "Fill this cell. The filled cell at E1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[3,1]] },
    // 86
    { hint: "Mark this cell with X. Column 4 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[13,2]] },
    // 87
    { hint: "Mark this cell with X. Column 4 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[23,2]] },
    // 88
    { hint: "Fill this cell. The filled cell at D1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[2,1]] },
    // 89
    { hint: "Mark this cell with X. Row 1 already contains 7 filled cells, so no other cell in it can belong to the snake.",
      set: [[0,2]] },
    // 90
    { hint: "Mark this cell with X. Row 1 already contains 7 filled cells, so no other cell in it can belong to the snake.",
      set: [[1,2]] },
    // 91
    { hint: "Fill this cell. The filled cell at C1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[12,1]] },
    // 92
    { hint: "Mark this cell with X. Column 3 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[22,2]] },
    // 93
    { hint: "Fill this cell. Row 3 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[20,1]] },
    // 94
    { hint: "Fill this cell. Row 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[21,1]] },
    // 95
    { hint: "Fill this cell. The filled cell at C2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[11,1]] },
    // 96
    { hint: "Mark this cell with X. Row 2 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[10,2]] },
    // 97
    { hint: "Fill this cell. Column 1 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

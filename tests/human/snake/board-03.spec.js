// Snake, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjEwLCJwIjpbWzEsNF0sWzAsNF0sWzAsNV0sWzAsNl0sWzAsN10sWzEsN10sWzEsOF0sWzEsOV0sWzIsOV0sWzMsOV0sWzQsOV0sWzUsOV0sWzUsOF0sWzYsOF0sWzYsN10sWzcsN10sWzcsNl0sWzcsNV0sWzgsNV0sWzgsNF0sWzksNF0sWzksM10sWzksMl0sWzgsMl0sWzcsMl0sWzYsMl0sWzYsMV0sWzUsMV0sWzUsMF0sWzQsMF0sWzMsMF0sWzIsMF0sWzEsMF0sWzEsMV0sWzEsMl0sWzIsMl0sWzMsMl0sWzMsM10sWzQsM10sWzQsNF0sWzQsNV0sWzUsNV1dfX0',
  steps: [
    // 1
    { hint: "Fill this cell. Suppose this cell were marked empty. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[4,1]] },
    // 2
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[13,2]] },
    // 3
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[15,2]] },
    // 4
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[24,2]] },
    // 5
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[23,2]] },
    // 6
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[25,2]] },
    // 7
    { hint: "Fill this cell. Suppose this cell were marked empty. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[45,1]] },
    // 8
    { hint: "Mark this cell with X. The tail already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[54,2]] },
    // 9
    { hint: "Mark this cell with X. The tail already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[56,2]] },
    // 10
    { hint: "Mark this cell with X. The tail already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[65,2]] },
    // 11
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[64,2]] },
    // 12
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[66,2]] },
    // 13
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: F1 gets X-marked; C1 gets filled; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[3,2]] },
    // 14
    { hint: "Fill this cell. The filled cell at E1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[5,1]] },
    // 15
    { hint: "Fill this cell. The filled cell at F1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[6,1]] },
    // 16
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules force: A2 gets filled; B2 gets filled; G2 gets filled; H2 gets filled; I2 gets filled; J2 gets filled; … and 10 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[12,1]] },
    // 17
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: G3 gets X-marked; G4 gets X-marked; G5 gets X-marked; G8 gets X-marked; G9 gets X-marked; G10 gets X-marked; … and 2 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[16,2]] },
    // 18
    { hint: "Fill this cell. Row 2 needs 5 more filled cells, and exactly 5 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[10,1]] },
    // 19
    { hint: "Fill this cell. Row 2 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[11,1]] },
    // 20
    { hint: "Fill this cell. Row 2 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[17,1]] },
    // 21
    { hint: "Fill this cell. Row 2 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[18,1]] },
    // 22
    { hint: "Fill this cell. Row 2 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[19,1]] },
    // 23
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[1,2]] },
    // 24
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[8,2]] },
    // 25
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[21,2]] },
    // 26
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[28,2]] },
    // 27
    { hint: "Fill this cell. The filled cell at G1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[7,1]] },
    // 28
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[0,2]] },
    // 29
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[2,2]] },
    // 30
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[9,2]] },
    // 31
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[27,2]] },
    // 32
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[26,2]] },
    // 33
    { hint: "Fill this cell. Row 3 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[20,1]] },
    // 34
    { hint: "Fill this cell. Row 3 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[22,1]] },
    // 35
    { hint: "Fill this cell. Row 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[29,1]] },
    // 36
    { hint: "Fill this cell. The filled cell at A3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[30,1]] },
    // 37
    { hint: "Fill this cell. The filled cell at C3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[32,1]] },
    // 38
    { hint: "Fill this cell. The filled cell at J3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[39,1]] },
    // 39
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: B4 gets X-marked; D4 gets X-marked; F4 gets X-marked; … plus a few more; Now look at cell E5 — it's still undecided, but every choice breaks the rules: • if you fill it, Row 6 ends up with 6 filled cells when its clue only allows 5; • if you mark it empty, two snake cells touch diagonally with both corner cells already known empty. Both options for (5, 5) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[34,2]] },
    // 40
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: B4 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; G4 gets X-marked because a structural rule forces it; H4 gets X-marked because a structural rule forces it; I4 gets X-marked because a structural rule forces it; E5 gets X-marked because an adjacent snake cell is already at its max connections; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[35,2]] },
    // 41
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: E8 gets filled because every undecided cell in its row or column must be filled; E9 gets filled because every undecided cell in its row or column must be filled; E10 gets filled because every undecided cell in its row or column must be filled; G5 gets filled because the snake has only one legal way to extend here; G4 gets X-marked because a structural rule forces it; G8 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[44,1]] },
    // 42
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[46,2]] },
    // 43
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[36,2]] },
    // 44
    { hint: "Fill this cell. The filled cell at E5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[43,1]] },
    // 45
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: D4 gets X-marked because an adjacent snake cell is already at its max connections; C5 gets X-marked because an adjacent snake cell is already at its max connections; B4 gets filled because the snake has only one legal way to extend here; but then two snake cells touch diagonally with both corner cells already known empty. So this cell must be empty.",
      set: [[53,2]] },
    // 46
    { hint: "Mark this cell with X. Suppose this cell were filled. Now look at cell C5 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, Row 6 ends up with 6 filled cells when its clue only allows 5. Both options for (5, 3) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[57,2]] },
    // 47
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules first force: F9 gets filled; F10 gets filled; Now look at cell C5 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (5, 3) fail — so the original assumption is wrong, and this cell must be part of the snake.",
      set: [[75,1]] },
    // 48
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: C5 gets filled because the snake has only one legal way to extend here; B4 gets X-marked because an adjacent snake cell is already at its max connections; B5 gets X-marked because an adjacent snake cell is already at its max connections; C6 gets X-marked because an adjacent snake cell is already at its max connections; A5 gets filled because the snake has only one legal way to extend here; H5 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[33,1]] },
    // 49
    { hint: "Mark this cell with X. Row 4 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[31,2]] },
    // 50
    { hint: "Mark this cell with X. Row 4 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[37,2]] },
    // 51
    { hint: "Mark this cell with X. Row 4 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[38,2]] },
    // 52
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[42,2]] },
    // 53
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[41,2]] },
    // 54
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[52,2]] },
    // 55
    { hint: "Fill this cell. Row 6 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[50,1]] },
    // 56
    { hint: "Fill this cell. Row 6 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[51,1]] },
    // 57
    { hint: "Fill this cell. Row 6 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[58,1]] },
    // 58
    { hint: "Fill this cell. Row 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[59,1]] },
    // 59
    { hint: "Fill this cell. Column 3 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[62,1]] },
    // 60
    { hint: "Fill this cell. Column 3 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[72,1]] },
    // 61
    { hint: "Fill this cell. Column 3 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[82,1]] },
    // 62
    { hint: "Fill this cell. Column 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[92,1]] },
    // 63
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[71,2]] },
    // 64
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[73,2]] },
    // 65
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[81,2]] },
    // 66
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[83,2]] },
    // 67
    { hint: "Fill this cell. The filled cell at A4 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[40,1]] },
    // 68
    { hint: "Mark this cell with X. Column 1 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[60,2]] },
    // 69
    { hint: "Mark this cell with X. Column 1 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[70,2]] },
    // 70
    { hint: "Mark this cell with X. Column 1 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[80,2]] },
    // 71
    { hint: "Mark this cell with X. Column 1 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[90,2]] },
    // 72
    { hint: "Fill this cell. The filled cell at J4 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[49,1]] },
    // 73
    { hint: "Mark this cell with X. Row 5 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[47,2]] },
    // 74
    { hint: "Mark this cell with X. Row 5 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[48,2]] },
    // 75
    { hint: "Mark this cell with X. Column 10 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[69,2]] },
    // 76
    { hint: "Mark this cell with X. Column 10 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[79,2]] },
    // 77
    { hint: "Mark this cell with X. Column 10 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[89,2]] },
    // 78
    { hint: "Mark this cell with X. Column 10 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[99,2]] },
    // 79
    { hint: "Fill this cell. The filled cell at B6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[61,1]] },
    // 80
    { hint: "Mark this cell with X. Column 2 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[91,2]] },
    // 81
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[63,2]] },
    // 82
    { hint: "Fill this cell. Row 7 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[67,1]] },
    // 83
    { hint: "Fill this cell. Row 7 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[68,1]] },
    // 84
    { hint: "Fill this cell. Column 4 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[93,1]] },
    // 85
    { hint: "Mark this cell with X. Column 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[78,2]] },
    // 86
    { hint: "Mark this cell with X. Column 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[88,2]] },
    // 87
    { hint: "Mark this cell with X. Column 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[98,2]] },
    // 88
    { hint: "Fill this cell. The filled cell at H7 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[77,1]] },
    // 89
    { hint: "Mark this cell with X. Column 8 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[87,2]] },
    // 90
    { hint: "Mark this cell with X. Column 8 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[97,2]] },
    // 91
    { hint: "Fill this cell. The filled cell at H8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[76,1]] },
    // 92
    { hint: "Mark this cell with X. Row 8 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[74,2]] },
    // 93
    { hint: "Fill this cell. Column 5 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[84,1]] },
    // 94
    { hint: "Fill this cell. Column 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[94,1]] },
    // 95
    { hint: "Mark this cell with X. Row 10 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[95,2]] },
    // 96
    { hint: "Mark this cell with X. Row 10 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[96,2]] },
    // 97
    { hint: "Fill this cell. Column 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[85,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

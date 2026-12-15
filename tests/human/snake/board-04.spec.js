// Snake, board 04 (size 13), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 4, {
  size: 13,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjEzLCJwIjpbWzYsMTFdLFs1LDExXSxbNSwxMF0sWzUsOV0sWzYsOV0sWzYsOF0sWzYsN10sWzcsN10sWzgsN10sWzgsNl0sWzksNl0sWzEwLDZdLFsxMCw3XSxbMTAsOF0sWzExLDhdLFsxMiw4XSxbMTIsN10sWzEyLDZdLFsxMiw1XSxbMTIsNF0sWzExLDRdLFsxMCw0XSxbOSw0XSxbOSwzXSxbOCwzXSxbNywzXSxbNywyXSxbNiwyXSxbNSwyXSxbNSwzXSxbNCwzXSxbMywzXSxbMiwzXSxbMiw0XSxbMiw1XSxbMSw1XSxbMSw2XSxbMSw3XSxbMSw4XSxbMiw4XSxbMiw5XSxbMiwxMF0sWzEsMTBdXX19',
  steps: [
    // 1
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[0,2]] },
    // 2
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[1,2]] },
    // 3
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[2,2]] },
    // 4
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[3,2]] },
    // 5
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[4,2]] },
    // 6
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[5,2]] },
    // 7
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[6,2]] },
    // 8
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[7,2]] },
    // 9
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[8,2]] },
    // 10
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[9,2]] },
    // 11
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[10,2]] },
    // 12
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[11,2]] },
    // 13
    { hint: "Mark this cell with X. Row 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[12,2]] },
    // 14
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[13,2]] },
    // 15
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[26,2]] },
    // 16
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[39,2]] },
    // 17
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[52,2]] },
    // 18
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[65,2]] },
    // 19
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[78,2]] },
    // 20
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[91,2]] },
    // 21
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[104,2]] },
    // 22
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[117,2]] },
    // 23
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[130,2]] },
    // 24
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[143,2]] },
    // 25
    { hint: "Mark this cell with X. Column 1 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[156,2]] },
    // 26
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[14,2]] },
    // 27
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[27,2]] },
    // 28
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[40,2]] },
    // 29
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[53,2]] },
    // 30
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[66,2]] },
    // 31
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[79,2]] },
    // 32
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[92,2]] },
    // 33
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[105,2]] },
    // 34
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[118,2]] },
    // 35
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[131,2]] },
    // 36
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[144,2]] },
    // 37
    { hint: "Mark this cell with X. Column 2 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[157,2]] },
    // 38
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[25,2]] },
    // 39
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[38,2]] },
    // 40
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[51,2]] },
    // 41
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[64,2]] },
    // 42
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[77,2]] },
    // 43
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[90,2]] },
    // 44
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[103,2]] },
    // 45
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[116,2]] },
    // 46
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[129,2]] },
    // 47
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[142,2]] },
    // 48
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[155,2]] },
    // 49
    { hint: "Mark this cell with X. Column 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[168,2]] },
    // 50
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: L2 gets X-marked; K3 gets X-marked; L3 gets X-marked; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[22,2]] },
    // 51
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: L3 gets X-marked because a structural rule forces it; L4 gets X-marked because a structural rule forces it; L5 gets X-marked because a structural rule forces it; L6 gets X-marked because a structural rule forces it; L8 gets X-marked because a structural rule forces it; L9 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[24,2]] },
    // 52
    { hint: "Fill this cell. The tail needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[36,1]] },
    // 53
    { hint: "Fill this cell. Suppose this cell were marked empty. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[76,1]] },
    // 54
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[37,2]] },
    // 55
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[50,2]] },
    // 56
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[63,2]] },
    // 57
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[102,2]] },
    // 58
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[115,2]] },
    // 59
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[128,2]] },
    // 60
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[141,2]] },
    // 61
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[154,2]] },
    // 62
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[167,2]] },
    // 63
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[88,2]] },
    // 64
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[101,2]] },
    // 65
    { hint: "Fill this cell. The filled cell at L6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[75,1]] },
    // 66
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[49,2]] },
    // 67
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[62,2]] },
    // 68
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[114,2]] },
    // 69
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[127,2]] },
    // 70
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[140,2]] },
    // 71
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[153,2]] },
    // 72
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[166,2]] },
    // 73
    { hint: "Fill this cell. The filled cell at K3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[35,1]] },
    // 74
    { hint: "Fill this cell. The filled cell at K6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[74,1]] },
    // 75
    { hint: "Fill this cell. Suppose this cell were marked empty. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[21,1]] },
    // 76
    { hint: "Fill this cell. The filled cell at I2 needs 2 more snake connections, and only 2 legal neighbours remain — so this cell must continue the snake.",
      set: [[34,1]] },
    // 77
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[33,2]] },
    // 78
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[47,2]] },
    // 79
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[46,2]] },
    // 80
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[48,2]] },
    // 81
    { hint: "Fill this cell. The filled cell at I2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[20,1]] },
    // 82
    { hint: "Fill this cell. The filled cell at H2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[19,1]] },
    // 83
    { hint: "Fill this cell. Suppose this cell were marked empty. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[87,1]] },
    // 84
    { hint: "Mark this cell with X. Column 10 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[61,2]] },
    // 85
    { hint: "Mark this cell with X. Column 10 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[100,2]] },
    // 86
    { hint: "Mark this cell with X. Column 10 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[113,2]] },
    // 87
    { hint: "Mark this cell with X. Column 10 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[126,2]] },
    // 88
    { hint: "Mark this cell with X. Column 10 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[139,2]] },
    // 89
    { hint: "Mark this cell with X. Column 10 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[152,2]] },
    // 90
    { hint: "Mark this cell with X. Column 10 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[165,2]] },
    // 91
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[73,2]] },
    // 92
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[60,2]] },
    // 93
    { hint: "Fill this cell. The filled cell at J7 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[86,1]] },
    // 94
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules force: H6 gets X-marked; I8 gets filled; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[85,1]] },
    // 95
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[99,2]] },
    // 96
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules force: G3 gets filled; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[18,1]] },
    // 97
    { hint: "Mark this cell with X. Row 2 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[15,2]] },
    // 98
    { hint: "Mark this cell with X. Row 2 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[16,2]] },
    // 99
    { hint: "Mark this cell with X. Row 2 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[17,2]] },
    // 100
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[32,2]] },
    // 101
    { hint: "Fill this cell. The filled cell at F2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[31,1]] },
    // 102
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: G7 gets X-marked; H8 gets X-marked; G8 gets X-marked; Now look at cell H5 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (5, 8) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[72,2]] },
    // 103
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: C7 gets X-marked; D7 gets X-marked; E7 gets X-marked; F7 gets X-marked; H8 gets X-marked; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[84,2]] },
    // 104
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[71,2]] },
    // 105
    { hint: "Fill this cell. The filled cell at H7 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[98,1]] },
    // 106
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: I10 gets filled; H9 gets filled; G8 gets X-marked; … plus a few more; Now look at cell F4 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (4, 6) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[112,2]] },
    // 107
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: C4 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; E4 gets X-marked because a structural rule forces it; F4 gets X-marked because a structural rule forces it; G5 gets filled because the snake has only one legal way to extend here; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[45,2]] },
    // 108
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: C5 gets X-marked; D5 gets X-marked; E5 gets X-marked; … plus a few more; Now look at cell C3 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (3, 3) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[59,2]] },
    // 109
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: C7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; E7 gets X-marked because a structural rule forces it; F4 gets X-marked because a structural rule forces it; F5 gets X-marked because a structural rule forces it; F6 gets X-marked because a structural rule forces it; … and a few more like that; but then Row 5 ends up with 2 filled cells when its clue only allows 1. So this cell must be empty.",
      set: [[83,2]] },
    // 110
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: H9 gets X-marked; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[97,2]] },
    // 111
    { hint: "Fill this cell. The filled cell at H8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[111,1]] },
    // 112
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: I11 gets filled because the snake has only one legal way to extend here; H10 gets filled because the snake has only one legal way to extend here; G9 gets X-marked because an adjacent snake cell is already at its max connections; G10 gets X-marked because an adjacent snake cell is already at its max connections; H11 gets X-marked because an adjacent snake cell is already at its max connections; I12 gets filled because the snake has only one legal way to extend here; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[125,2]] },
    // 113
    { hint: "Fill this cell. Column 9 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[138,1]] },
    // 114
    { hint: "Fill this cell. Column 9 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[151,1]] },
    // 115
    { hint: "Fill this cell. Column 9 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[164,1]] },
    // 116
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[150,2]] },
    // 117
    { hint: "Fill this cell. The filled cell at I11 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[137,1]] },
    // 118
    { hint: "Fill this cell. The filled cell at I13 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[163,1]] },
    // 119
    { hint: "Mark this cell with X. Column 8 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[124,2]] },
    // 120
    { hint: "Fill this cell. The filled cell at H9 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[110,1]] },
    // 121
    { hint: "Fill this cell. The filled cell at H11 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[136,1]] },
    // 122
    { hint: "Fill this cell. The filled cell at H13 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[162,1]] },
    // 123
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: C3 gets filled because every undecided cell in its row or column must be filled; D3 gets filled because every undecided cell in its row or column must be filled; F4 gets filled because the snake has only one legal way to extend here; C4 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; E4 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[30,1]] },
    // 124
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[44,2]] },
    // 125
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: C5 gets X-marked because a structural rule forces it; D5 gets X-marked because a structural rule forces it; E5 gets X-marked because a structural rule forces it; F5 gets X-marked because a structural rule forces it; G10 gets X-marked because a structural rule forces it; G12 gets X-marked because a structural rule forces it; … and a few more like that; but then Column 6 ends up with 5 filled cells when its clue only allows 3. So this cell must be empty.",
      set: [[58,2]] },
    // 126
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: F5 gets X-marked because a structural rule forces it; F8 gets X-marked because a structural rule forces it; F9 gets X-marked because a structural rule forces it; F10 gets X-marked because a structural rule forces it; F11 gets X-marked because a structural rule forces it; F12 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[70,2]] },
    // 127
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: C7 gets X-marked; D7 gets X-marked; E6 gets filled; E8 gets filled; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[82,2]] },
    // 128
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: F5 gets X-marked because a structural rule forces it; F9 gets X-marked because a structural rule forces it; F10 gets X-marked because a structural rule forces it; F11 gets X-marked because a structural rule forces it; F12 gets X-marked because a structural rule forces it; F13 gets X-marked because a structural rule forces it; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[96,2]] },
    // 129
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules first force: C3 gets filled; E4 gets filled; C4 gets X-marked; … plus a few more; Now look at cell D9 — it's still undecided, but every choice breaks the rules: • if you fill it, Row 8 would need 1 more filled cells but only 0 would remain undecided; • if you mark it empty, a contradiction with one of the rules appears. Both options for (9, 4) fail — so the original assumption is wrong, and this cell must be part of the snake.",
      set: [[29,1]] },
    // 130
    { hint: "Mark this cell with X. Row 3 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[28,2]] },
    // 131
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[43,2]] },
    // 132
    { hint: "Fill this cell. The filled cell at D3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[42,1]] },
    // 133
    { hint: "Mark this cell with X. Row 4 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[41,2]] },
    // 134
    { hint: "Fill this cell. The filled cell at D4 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[55,1]] },
    // 135
    { hint: "Mark this cell with X. Row 5 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[54,2]] },
    // 136
    { hint: "Mark this cell with X. Row 5 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[56,2]] },
    // 137
    { hint: "Mark this cell with X. Row 5 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[57,2]] },
    // 138
    { hint: "Fill this cell. The filled cell at D5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[68,1]] },
    // 139
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: C6 gets X-marked because a structural rule forces it; D7 gets X-marked because an adjacent snake cell is already at its max connections; C7 gets filled because every undecided cell in its row or column must be filled; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[69,2]] },
    // 140
    { hint: "Fill this cell. Row 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[67,1]] },
    // 141
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[81,2]] },
    // 142
    { hint: "Fill this cell. Row 7 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[80,1]] },
    // 143
    { hint: "Fill this cell. The filled cell at C7 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[93,1]] },
    // 144
    { hint: "Mark this cell with X. Column 3 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[106,2]] },
    // 145
    { hint: "Mark this cell with X. Column 3 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[119,2]] },
    // 146
    { hint: "Mark this cell with X. Column 3 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[132,2]] },
    // 147
    { hint: "Mark this cell with X. Column 3 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[145,2]] },
    // 148
    { hint: "Mark this cell with X. Column 3 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[158,2]] },
    // 149
    { hint: "Fill this cell. The filled cell at C8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[94,1]] },
    // 150
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[95,2]] },
    // 151
    { hint: "Fill this cell. The filled cell at D8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[107,1]] },
    // 152
    { hint: "Mark this cell with X. Row 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[108,2]] },
    // 153
    { hint: "Mark this cell with X. Row 9 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[109,2]] },
    // 154
    { hint: "Fill this cell. Column 5 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[121,1]] },
    // 155
    { hint: "Fill this cell. Column 5 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[134,1]] },
    // 156
    { hint: "Mark this cell with X. Row 11 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[133,2]] },
    // 157
    { hint: "Mark this cell with X. Row 11 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[135,2]] },
    // 158
    { hint: "Fill this cell. Column 5 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[147,1]] },
    // 159
    { hint: "Mark this cell with X. Row 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[146,2]] },
    // 160
    { hint: "Mark this cell with X. Row 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[148,2]] },
    // 161
    { hint: "Mark this cell with X. Row 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[149,2]] },
    // 162
    { hint: "Fill this cell. Column 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[160,1]] },
    // 163
    { hint: "Fill this cell. Column 7 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[123,1]] },
    // 164
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[122,2]] },
    // 165
    { hint: "Fill this cell. Row 10 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[120,1]] },
    // 166
    { hint: "Mark this cell with X. Column 4 already contains 7 filled cells, so no other cell in it can belong to the snake.",
      set: [[159,2]] },
    // 167
    { hint: "Fill this cell. Row 13 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[161,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

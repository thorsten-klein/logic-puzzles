// Snake, board 04 (size 13), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 4, {
  size: 13,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjEzLCJwIjpbWzksMTJdLFs4LDEyXSxbNywxMl0sWzYsMTJdLFs1LDEyXSxbNCwxMl0sWzMsMTJdLFszLDExXSxbMiwxMV0sWzIsMTBdLFsxLDEwXSxbMCwxMF0sWzAsOV0sWzAsOF0sWzAsN10sWzEsN10sWzIsN10sWzIsNl0sWzMsNl0sWzMsNV0sWzMsNF0sWzIsNF0sWzEsNF0sWzEsM10sWzEsMl0sWzEsMV0sWzEsMF0sWzIsMF0sWzMsMF0sWzMsMV0sWzMsMl0sWzQsMl0sWzUsMl0sWzYsMl0sWzYsMV0sWzcsMV0sWzcsMF0sWzgsMF0sWzksMF0sWzEwLDBdLFsxMSwwXSxbMTEsMV0sWzExLDJdXSwicHJlc2V0IjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[156,2]] },
    // 2
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[157,2]] },
    // 3
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[158,2]] },
    // 4
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[159,2]] },
    // 5
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[160,2]] },
    // 6
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[161,2]] },
    // 7
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[162,2]] },
    // 8
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[163,2]] },
    // 9
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[164,2]] },
    // 10
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[165,2]] },
    // 11
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[166,2]] },
    // 12
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[167,2]] },
    // 13
    { hint: "Mark this cell with X. Row 13 already contains 0 filled cells, so no other cell in it can belong to the snake.",
      set: [[168,2]] },
    // 14
    { hint: "Fill this cell. Suppose this cell were marked empty. Now look at cell M8 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (8, 13) fail — so the original assumption is wrong, and this cell must be part of the snake.",
      set: [[116,1]] },
    // 15
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[128,2]] },
    // 16
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[142,2]] },
    // 17
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[141,2]] },
    // 18
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules first force: B11 gets X-marked; D12 gets filled; D1 gets X-marked; … plus a few more; Now look at cell A7 — it's still undecided, but every choice breaks the rules: • if you fill it, Row 6 ends up with 3 filled cells when its clue only allows 2; • if you mark it empty, a contradiction with one of the rules appears. Both options for (7, 1) fail — so the original assumption is wrong, and this cell must be part of the snake.",
      set: [[144,1]] },
    // 19
    { hint: "Mark this cell with X. The tail already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[146,2]] },
    // 20
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[133,2]] },
    // 21
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: M6 gets filled because the snake has only one legal way to extend here; L7 gets filled because the snake has only one legal way to extend here; L9 gets filled because the snake has only one legal way to extend here; but then Column 12 ends up with 3 filled cells when its clue only allows 2. So this cell must be part of the snake.",
      set: [[103,1]] },
    // 22
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[102,2]] },
    // 23
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[115,2]] },
    // 24
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: A10 gets X-marked; B10 gets X-marked; D10 gets X-marked; … plus a few more; Now look at cell L2 — it's still undecided, but every choice breaks the rules: • if you fill it, a 2×2 block of snake cells forms; • if you mark it empty, a contradiction with one of the rules appears. Both options for (2, 12) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[127,2]] },
    // 25
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A11 gets X-marked because a structural rule forces it; E11 gets X-marked because a structural rule forces it; F11 gets X-marked because a structural rule forces it; G11 gets X-marked because a structural rule forces it; H11 gets X-marked because a structural rule forces it; I11 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[131,2]] },
    // 26
    { hint: "Fill this cell. The filled cell at B12 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[143,1]] },
    // 27
    { hint: "Mark this cell with X. Row 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[147,2]] },
    // 28
    { hint: "Mark this cell with X. Row 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[148,2]] },
    // 29
    { hint: "Mark this cell with X. Row 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[149,2]] },
    // 30
    { hint: "Mark this cell with X. Row 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[150,2]] },
    // 31
    { hint: "Mark this cell with X. Row 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[151,2]] },
    // 32
    { hint: "Mark this cell with X. Row 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[152,2]] },
    // 33
    { hint: "Mark this cell with X. Row 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[153,2]] },
    // 34
    { hint: "Mark this cell with X. Row 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[154,2]] },
    // 35
    { hint: "Mark this cell with X. Row 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[155,2]] },
    // 36
    { hint: "Fill this cell. The filled cell at A12 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[130,1]] },
    // 37
    { hint: "Mark this cell with X. Row 11 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[134,2]] },
    // 38
    { hint: "Mark this cell with X. Row 11 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[135,2]] },
    // 39
    { hint: "Mark this cell with X. Row 11 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[136,2]] },
    // 40
    { hint: "Mark this cell with X. Row 11 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[137,2]] },
    // 41
    { hint: "Mark this cell with X. Row 11 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[138,2]] },
    // 42
    { hint: "Mark this cell with X. Row 11 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[139,2]] },
    // 43
    { hint: "Mark this cell with X. Row 11 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[140,2]] },
    // 44
    { hint: "Fill this cell. The filled cell at A11 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[117,1]] },
    // 45
    { hint: "Mark this cell with X. Row 10 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[118,2]] },
    // 46
    { hint: "Mark this cell with X. Row 10 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[120,2]] },
    // 47
    { hint: "Mark this cell with X. Row 10 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[121,2]] },
    // 48
    { hint: "Mark this cell with X. Row 10 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[122,2]] },
    // 49
    { hint: "Mark this cell with X. Row 10 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[123,2]] },
    // 50
    { hint: "Mark this cell with X. Row 10 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[124,2]] },
    // 51
    { hint: "Mark this cell with X. Row 10 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[125,2]] },
    // 52
    { hint: "Mark this cell with X. Row 10 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[126,2]] },
    // 53
    { hint: "Fill this cell. The filled cell at A10 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[104,1]] },
    // 54
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[105,2]] },
    // 55
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[106,2]] },
    // 56
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[107,2]] },
    // 57
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[108,2]] },
    // 58
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[109,2]] },
    // 59
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[110,2]] },
    // 60
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[111,2]] },
    // 61
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[112,2]] },
    // 62
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[113,2]] },
    // 63
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[114,2]] },
    // 64
    { hint: "Fill this cell. The filled cell at A9 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[91,1]] },
    // 65
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: L7 gets filled because the snake has only one legal way to extend here; A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; E7 gets X-marked because a structural rule forces it; F7 gets X-marked because a structural rule forces it; … and a few more like that; but then Row 8 ends up with 4 filled cells when its clue only allows 3. So this cell must be part of the snake.",
      set: [[77,1]] },
    // 66
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[89,2]] },
    // 67
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: B8 gets X-marked because a structural rule forces it; D8 gets X-marked because a structural rule forces it; E8 gets X-marked because a structural rule forces it; F8 gets X-marked because a structural rule forces it; G8 gets X-marked because a structural rule forces it; H8 gets X-marked because a structural rule forces it; … and a few more like that; but then Row 6 ends up with 3 filled cells when its clue only allows 2. So this cell must be empty.",
      set: [[93,2]] },
    // 68
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: B8 gets X-marked because a structural rule forces it; D8 gets X-marked because a structural rule forces it; E8 gets X-marked because a structural rule forces it; F8 gets X-marked because a structural rule forces it; G8 gets X-marked because a structural rule forces it; H8 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[101,2]] },
    // 69
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: L6 gets filled because the snake has only one legal way to extend here; A6 gets X-marked because a structural rule forces it; B6 gets X-marked because a structural rule forces it; C6 gets X-marked because a structural rule forces it; D6 gets X-marked because a structural rule forces it; E6 gets X-marked because a structural rule forces it; … and a few more like that; but then Row 7 ends up with 4 filled cells when its clue only allows 3. So this cell must be part of the snake.",
      set: [[64,1]] },
    // 70
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[76,2]] },
    // 71
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; E7 gets X-marked because a structural rule forces it; F7 gets X-marked because a structural rule forces it; G7 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[88,2]] },
    // 72
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: A7 gets filled because the snake has only one legal way to extend here; B7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; E7 gets X-marked because a structural rule forces it; F7 gets X-marked because a structural rule forces it; G7 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[92,1]] },
    // 73
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[94,2]] },
    // 74
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[95,2]] },
    // 75
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[96,2]] },
    // 76
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[97,2]] },
    // 77
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[98,2]] },
    // 78
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[99,2]] },
    // 79
    { hint: "Mark this cell with X. Row 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[100,2]] },
    // 80
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[78,2]] },
    // 81
    { hint: "Fill this cell. The filled cell at B8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[79,1]] },
    // 82
    { hint: "Mark this cell with X. Row 7 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[81,2]] },
    // 83
    { hint: "Mark this cell with X. Row 7 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[82,2]] },
    // 84
    { hint: "Mark this cell with X. Row 7 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[83,2]] },
    // 85
    { hint: "Mark this cell with X. Row 7 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[84,2]] },
    // 86
    { hint: "Mark this cell with X. Row 7 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[85,2]] },
    // 87
    { hint: "Mark this cell with X. Row 7 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[86,2]] },
    // 88
    { hint: "Mark this cell with X. Row 7 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[87,2]] },
    // 89
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[66,2]] },
    // 90
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[65,2]] },
    // 91
    { hint: "Fill this cell. The filled cell at C7 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[67,1]] },
    // 92
    { hint: "Mark this cell with X. Row 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[68,2]] },
    // 93
    { hint: "Mark this cell with X. Row 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[69,2]] },
    // 94
    { hint: "Mark this cell with X. Row 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[70,2]] },
    // 95
    { hint: "Mark this cell with X. Row 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[71,2]] },
    // 96
    { hint: "Mark this cell with X. Row 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[72,2]] },
    // 97
    { hint: "Mark this cell with X. Row 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[73,2]] },
    // 98
    { hint: "Mark this cell with X. Row 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[74,2]] },
    // 99
    { hint: "Mark this cell with X. Row 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[75,2]] },
    // 100
    { hint: "Fill this cell. The filled cell at C6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[54,1]] },
    // 101
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[52,2]] },
    // 102
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[53,2]] },
    // 103
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[55,2]] },
    // 104
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[56,2]] },
    // 105
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[57,2]] },
    // 106
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[58,2]] },
    // 107
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[59,2]] },
    // 108
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[60,2]] },
    // 109
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[61,2]] },
    // 110
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[62,2]] },
    // 111
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[63,2]] },
    // 112
    { hint: "Fill this cell. The filled cell at C5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[41,1]] },
    // 113
    { hint: "Fill this cell. The filled cell at M5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[51,1]] },
    // 114
    { hint: "Mark this cell with X. Column 13 already contains 7 filled cells, so no other cell in it can belong to the snake.",
      set: [[12,2]] },
    // 115
    { hint: "Mark this cell with X. Column 13 already contains 7 filled cells, so no other cell in it can belong to the snake.",
      set: [[25,2]] },
    // 116
    { hint: "Mark this cell with X. Column 13 already contains 7 filled cells, so no other cell in it can belong to the snake.",
      set: [[38,2]] },
    // 117
    { hint: "Fill this cell. The filled cell at M4 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[50,1]] },
    // 118
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[11,2]] },
    // 119
    { hint: "Mark this cell with X. Column 12 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[24,2]] },
    // 120
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[49,2]] },
    // 121
    { hint: "Fill this cell. Column 11 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[10,1]] },
    // 122
    { hint: "Fill this cell. Column 11 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[23,1]] },
    // 123
    { hint: "Fill this cell. Column 11 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[36,1]] },
    // 124
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[22,2]] },
    // 125
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[35,2]] },
    // 126
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[48,2]] },
    // 127
    { hint: "Fill this cell. Column 10 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[9,1]] },
    // 128
    { hint: "Fill this cell. The filled cell at J1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[8,1]] },
    // 129
    { hint: "Mark this cell with X. Column 9 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[21,2]] },
    // 130
    { hint: "Mark this cell with X. Column 9 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[34,2]] },
    // 131
    { hint: "Mark this cell with X. Column 9 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[47,2]] },
    // 132
    { hint: "Fill this cell. The filled cell at I1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[7,1]] },
    // 133
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[0,2]] },
    // 134
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[1,2]] },
    // 135
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[2,2]] },
    // 136
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[3,2]] },
    // 137
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[4,2]] },
    // 138
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[5,2]] },
    // 139
    { hint: "Mark this cell with X. Row 1 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[6,2]] },
    // 140
    { hint: "Fill this cell. Column 1 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[13,1]] },
    // 141
    { hint: "Fill this cell. Column 1 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[26,1]] },
    // 142
    { hint: "Fill this cell. Column 1 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[39,1]] },
    // 143
    { hint: "Fill this cell. Column 5 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[17,1]] },
    // 144
    { hint: "Fill this cell. Column 5 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[30,1]] },
    // 145
    { hint: "Fill this cell. Column 5 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[43,1]] },
    // 146
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[27,2]] },
    // 147
    { hint: "Fill this cell. Column 2 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[14,1]] },
    // 148
    { hint: "Fill this cell. Column 2 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[40,1]] },
    // 149
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[28,2]] },
    // 150
    { hint: "Fill this cell. Column 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[15,1]] },
    // 151
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[29,2]] },
    // 152
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[31,2]] },
    // 153
    { hint: "Fill this cell. Row 3 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[32,1]] },
    // 154
    { hint: "Fill this cell. Row 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[33,1]] },
    // 155
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[42,2]] },
    // 156
    { hint: "Fill this cell. Column 4 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[16,1]] },
    // 157
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[18,2]] },
    // 158
    { hint: "Fill this cell. Column 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[44,1]] },
    // 159
    { hint: "Fill this cell. The filled cell at H1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[20,1]] },
    // 160
    { hint: "Mark this cell with X. Row 2 already contains 7 filled cells, so no other cell in it can belong to the snake.",
      set: [[19,2]] },
    // 161
    { hint: "Fill this cell. Column 7 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

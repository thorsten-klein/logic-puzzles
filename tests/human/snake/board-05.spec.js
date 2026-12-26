// Snake, board 05 (size 15), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 5, {
  size: 15,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjE1LCJwIjpbWzEwLDEyXSxbMTAsMTFdLFsxMSwxMV0sWzExLDEwXSxbMTIsMTBdLFsxMiw5XSxbMTMsOV0sWzE0LDldLFsxNCw4XSxbMTQsN10sWzE0LDZdLFsxNCw1XSxbMTQsNF0sWzE0LDNdLFsxNCwyXSxbMTMsMl0sWzEzLDFdLFsxMiwxXSxbMTEsMV0sWzEwLDFdLFsxMCwyXSxbOSwyXSxbOCwyXSxbOCwzXSxbNywzXSxbNiwzXSxbNSwzXSxbNSwyXSxbNSwxXSxbNCwxXSxbNCwwXSxbMywwXSxbMiwwXSxbMiwxXSxbMSwxXSxbMSwyXSxbMSwzXSxbMSw0XSxbMCw0XSxbMCw1XSxbMCw2XSxbMCw3XSxbMCw4XSxbMSw4XSxbMiw4XSxbMyw4XSxbNCw4XSxbNCw5XSxbNSw5XSxbNSwxMF0sWzUsMTFdLFs1LDEyXSxbNSwxM10sWzUsMTRdLFs0LDE0XSxbMywxNF0sWzIsMTRdLFsyLDEzXV0sInByZXNldCI6IjAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDIwMDAyMjAwMDAwMDAwMTIwMDIwMTAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDIwMjIwMDAwMDAwMDAwMjIyMTAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[27,2]] },
    // 2
    { hint: "Mark this cell with X. The tail already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[58,2]] },
    // 3
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[57,2]] },
    // 4
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[145,2]] },
    // 5
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[163,2]] },
    // 6
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[148,2]] },
    // 7
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[177,2]] },
    // 8
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[178,2]] },
    // 9
    { hint: "Fill this cell. The filled cell at O3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[59,1]] },
    // 10
    { hint: "Fill this cell. The filled cell at O4 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[74,1]] },
    // 11
    { hint: "Fill this cell. The filled cell at O5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[89,1]] },
    // 12
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[14,2]] },
    // 13
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[104,2]] },
    // 14
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[119,2]] },
    // 15
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[134,2]] },
    // 16
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[149,2]] },
    // 17
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[164,2]] },
    // 18
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[179,2]] },
    // 19
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[194,2]] },
    // 20
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[209,2]] },
    // 21
    { hint: "Mark this cell with X. Column 15 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[224,2]] },
    // 22
    { hint: "Fill this cell. The filled cell at O6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[88,1]] },
    // 23
    { hint: "Mark this cell with X. Column 14 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[13,2]] },
    // 24
    { hint: "Mark this cell with X. Column 14 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[103,2]] },
    // 25
    { hint: "Mark this cell with X. Column 14 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[118,2]] },
    // 26
    { hint: "Mark this cell with X. Column 14 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[133,2]] },
    // 27
    { hint: "Mark this cell with X. Column 14 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[193,2]] },
    // 28
    { hint: "Mark this cell with X. Column 14 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[208,2]] },
    // 29
    { hint: "Mark this cell with X. Column 14 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[223,2]] },
    // 30
    { hint: "Fill this cell. The filled cell at N6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[87,1]] },
    // 31
    { hint: "Mark this cell with X. Column 13 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[12,2]] },
    // 32
    { hint: "Mark this cell with X. Column 13 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[72,2]] },
    // 33
    { hint: "Mark this cell with X. Column 13 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[102,2]] },
    // 34
    { hint: "Mark this cell with X. Column 13 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[117,2]] },
    // 35
    { hint: "Mark this cell with X. Column 13 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[132,2]] },
    // 36
    { hint: "Mark this cell with X. Column 13 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[192,2]] },
    // 37
    { hint: "Mark this cell with X. Column 13 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[207,2]] },
    // 38
    { hint: "Mark this cell with X. Column 13 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[222,2]] },
    // 39
    { hint: "Fill this cell. The filled cell at M6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[86,1]] },
    // 40
    { hint: "Fill this cell. The filled cell at L11 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[176,1]] },
    // 41
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[11,2]] },
    // 42
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[26,2]] },
    // 43
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[41,2]] },
    // 44
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[56,2]] },
    // 45
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[71,2]] },
    // 46
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[101,2]] },
    // 47
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[116,2]] },
    // 48
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[131,2]] },
    // 49
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[191,2]] },
    // 50
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[206,2]] },
    // 51
    { hint: "Mark this cell with X. Column 12 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[221,2]] },
    // 52
    { hint: "Fill this cell. The filled cell at L6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[85,1]] },
    // 53
    { hint: "Fill this cell. The filled cell at L12 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[175,1]] },
    // 54
    { hint: "Fill this cell. The filled cell at K12 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[190,1]] },
    // 55
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[10,2]] },
    // 56
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[25,2]] },
    // 57
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[40,2]] },
    // 58
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[55,2]] },
    // 59
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[70,2]] },
    // 60
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[100,2]] },
    // 61
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[115,2]] },
    // 62
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[130,2]] },
    // 63
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[205,2]] },
    // 64
    { hint: "Mark this cell with X. Column 11 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[220,2]] },
    // 65
    { hint: "Fill this cell. The filled cell at K6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[84,1]] },
    // 66
    { hint: "Fill this cell. The filled cell at K13 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[189,1]] },
    // 67
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A10 gets X-marked because a structural rule forces it; B10 gets X-marked because a structural rule forces it; C10 gets X-marked because a structural rule forces it; D10 gets X-marked because a structural rule forces it; E10 gets X-marked because a structural rule forces it; F10 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[143,2]] },
    // 68
    { hint: "Mark this cell with X. Suppose this cell were filled. Now look at cell H10 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (10, 8) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[157,2]] },
    // 69
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A12 gets X-marked because a structural rule forces it; B12 gets X-marked because a structural rule forces it; C12 gets X-marked because a structural rule forces it; D12 gets X-marked because a structural rule forces it; E12 gets X-marked because a structural rule forces it; F12 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[173,2]] },
    // 70
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules first force: I4 gets filled; H3 gets filled; H4 gets X-marked; … plus a few more; Now look at cell J5 — it's still undecided, but every choice breaks the rules: • if you fill it, Row 1 would need 3 more filled cells but only 2 would remain undecided; • if you mark it empty, a contradiction with one of the rules appears. Both options for (5, 10) fail — so the original assumption is wrong, and this cell must be part of the snake.",
      set: [[23,1]] },
    // 71
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: H2 gets X-marked because filling it would close a 2×2 block; I4 gets X-marked because an adjacent snake cell is already at its max connections; I1 gets filled because the snake has only one legal way to extend here; H1 gets filled because the snake has only one legal way to extend here; H4 gets X-marked because a structural rule forces it; H5 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[37,2]] },
    // 72
    { hint: "Fill this cell. The filled cell at I3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[53,1]] },
    // 73
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: J7 gets filled because every undecided cell in its row or column must be filled; J14 gets filled because every undecided cell in its row or column must be filled; J15 gets filled because every undecided cell in its row or column must be filled; A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[69,1]] },
    // 74
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[83,2]] },
    // 75
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[99,2]] },
    // 76
    { hint: "Fill this cell. Column 10 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[204,1]] },
    // 77
    { hint: "Fill this cell. Column 10 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[219,1]] },
    // 78
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[98,2]] },
    // 79
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[188,2]] },
    // 80
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[203,2]] },
    // 81
    { hint: "Fill this cell. The filled cell at J5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[68,1]] },
    // 82
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[52,2]] },
    // 83
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[67,2]] },
    // 84
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[82,2]] },
    // 85
    { hint: "Fill this cell. The filled cell at J15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[218,1]] },
    // 86
    { hint: "Fill this cell. The filled cell at I15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[217,1]] },
    // 87
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: I1 gets X-marked because a structural rule forces it; I8 gets X-marked because a structural rule forces it; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[128,2]] },
    // 88
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A10 gets X-marked because a structural rule forces it; B10 gets X-marked because a structural rule forces it; C10 gets X-marked because a structural rule forces it; D10 gets X-marked because a structural rule forces it; E10 gets X-marked because a structural rule forces it; F10 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[142,2]] },
    // 89
    { hint: "Mark this cell with X. Suppose this cell were filled. Now look at cell I1 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, Column 7 ends up with 3 filled cells when its clue only allows 2. Both options for (1, 9) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[156,2]] },
    // 90
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A12 gets X-marked because a structural rule forces it; B12 gets X-marked because a structural rule forces it; C12 gets X-marked because a structural rule forces it; D12 gets X-marked because a structural rule forces it; E12 gets X-marked because a structural rule forces it; F12 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[172,2]] },
    // 91
    { hint: "Fill this cell. Suppose this cell were marked empty. Walking through the simple rules: I8 gets filled because every undecided cell in its row or column must be filled; H2 gets filled because the snake has only one legal way to extend here; A8 gets X-marked because a structural rule forces it; B8 gets X-marked because a structural rule forces it; C8 gets X-marked because a structural rule forces it; D8 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be part of the snake.",
      set: [[8,1]] },
    // 92
    { hint: "Mark this cell with X. Column 9 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[113,2]] },
    // 93
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[22,2]] },
    // 94
    { hint: "Fill this cell. The filled cell at I1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[7,1]] },
    // 95
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[97,2]] },
    // 96
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[112,2]] },
    // 97
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[127,2]] },
    // 98
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[187,2]] },
    // 99
    { hint: "Mark this cell with X. Column 8 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[202,2]] },
    // 100
    { hint: "Fill this cell. The filled cell at H1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[6,1]] },
    // 101
    { hint: "Fill this cell. The filled cell at H15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[216,1]] },
    // 102
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[21,2]] },
    // 103
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[36,2]] },
    // 104
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[51,2]] },
    // 105
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[66,2]] },
    // 106
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[81,2]] },
    // 107
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[96,2]] },
    // 108
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[111,2]] },
    // 109
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[126,2]] },
    // 110
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[141,2]] },
    // 111
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[171,2]] },
    // 112
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[186,2]] },
    // 113
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[201,2]] },
    // 114
    { hint: "Fill this cell. The filled cell at G1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[5,1]] },
    // 115
    { hint: "Fill this cell. The filled cell at G15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[215,1]] },
    // 116
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[20,2]] },
    // 117
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[35,2]] },
    // 118
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[50,2]] },
    // 119
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[65,2]] },
    // 120
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[80,2]] },
    // 121
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[95,2]] },
    // 122
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[110,2]] },
    // 123
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[125,2]] },
    // 124
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[140,2]] },
    // 125
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[155,2]] },
    // 126
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[170,2]] },
    // 127
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[185,2]] },
    // 128
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[200,2]] },
    // 129
    { hint: "Fill this cell. The filled cell at F1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[4,1]] },
    // 130
    { hint: "Mark this cell with X. Row 1 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[0,2]] },
    // 131
    { hint: "Mark this cell with X. Row 1 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[1,2]] },
    // 132
    { hint: "Mark this cell with X. Row 1 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[2,2]] },
    // 133
    { hint: "Mark this cell with X. Row 1 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[3,2]] },
    // 134
    { hint: "Fill this cell. The filled cell at E1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[19,1]] },
    // 135
    { hint: "Fill this cell. The filled cell at F15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[214,1]] },
    // 136
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[34,2]] },
    // 137
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[49,2]] },
    // 138
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[64,2]] },
    // 139
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[79,2]] },
    // 140
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[94,2]] },
    // 141
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[109,2]] },
    // 142
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[124,2]] },
    // 143
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[139,2]] },
    // 144
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[154,2]] },
    // 145
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[169,2]] },
    // 146
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[184,2]] },
    // 147
    { hint: "Mark this cell with X. Column 5 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[199,2]] },
    // 148
    { hint: "Fill this cell. The filled cell at E2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[18,1]] },
    // 149
    { hint: "Fill this cell. The filled cell at E15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[213,1]] },
    // 150
    { hint: "Mark this cell with X. Suppose this cell were filled. Now look at cell A2 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (2, 1) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[153,2]] },
    // 151
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: C2 gets X-marked because an adjacent snake cell is already at its max connections; A2 gets filled because every undecided cell in its row or column must be filled; B2 gets filled because every undecided cell in its row or column must be filled; A3 gets filled because the snake has only one legal way to extend here; B3 gets filled because the snake has only one legal way to extend here; but then Row 3 ends up with 6 filled cells when its clue only allows 5. So this cell must be empty.",
      set: [[33,2]] },
    // 152
    { hint: "Fill this cell. The filled cell at D2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[17,1]] },
    // 153
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A10 gets X-marked because a structural rule forces it; B10 gets X-marked because a structural rule forces it; C10 gets X-marked because a structural rule forces it; D9 gets filled because the snake has only one legal way to extend here; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[138,2]] },
    // 154
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules first force: A11 gets filled; B11 gets filled; Now look at cell A10 — it's still undecided, but every choice breaks the rules: • if you fill it, a snake cell ends up with 3 connected neighbours, when the maximum is 2; • if you mark it empty, a snake cell ends up with 3 connected neighbours, when the maximum is 2. Both options for (10, 1) fail — so the original assumption is wrong, and this cell must be part of the snake.",
      set: [[152,1]] },
    // 155
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A12 gets X-marked because a structural rule forces it; B12 gets X-marked because a structural rule forces it; C12 gets X-marked because a structural rule forces it; D13 gets filled because the snake has only one legal way to extend here; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[168,2]] },
    // 156
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: B2 gets X-marked; A2 gets filled; Now look at cell A3 — it's still undecided, but every choice breaks the rules: • if you fill it, Row 4 ends up with 4 filled cells when its clue only allows 3; • if you mark it empty, a contradiction with one of the rules appears. Both options for (3, 1) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[32,2]] },
    // 157
    { hint: "Fill this cell. Row 3 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[30,1]] },
    // 158
    { hint: "Fill this cell. Row 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[31,1]] },
    // 159
    { hint: "Fill this cell. The filled cell at C2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[16,1]] },
    // 160
    { hint: "Mark this cell with X. Row 2 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[15,2]] },
    // 161
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[46,2]] },
    // 162
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[47,2]] },
    // 163
    { hint: "Fill this cell. The filled cell at A3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[45,1]] },
    // 164
    { hint: "Mark this cell with X. Row 4 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[48,2]] },
    // 165
    { hint: "Fill this cell. The filled cell at A4 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[60,1]] },
    // 166
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[75,2]] },
    // 167
    { hint: "Fill this cell. Row 6 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[76,1]] },
    // 168
    { hint: "Fill this cell. Row 6 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[77,1]] },
    // 169
    { hint: "Fill this cell. Row 6 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[78,1]] },
    // 170
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[90,2]] },
    // 171
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[105,2]] },
    // 172
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[120,2]] },
    // 173
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[135,2]] },
    // 174
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[150,2]] },
    // 175
    { hint: "Fill this cell. Row 11 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[151,1]] },
    // 176
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[165,2]] },
    // 177
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[180,2]] },
    // 178
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[195,2]] },
    // 179
    { hint: "Mark this cell with X. Column 1 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[210,2]] },
    // 180
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[62,2]] },
    // 181
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[92,2]] },
    // 182
    { hint: "Fill this cell. The filled cell at A5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[61,1]] },
    // 183
    { hint: "Mark this cell with X. Row 5 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[63,2]] },
    // 184
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[91,2]] },
    // 185
    { hint: "Fill this cell. Row 7 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[93,1]] },
    // 186
    { hint: "Fill this cell. The filled cell at D7 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[108,1]] },
    // 187
    { hint: "Mark this cell with X. Row 8 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[106,2]] },
    // 188
    { hint: "Mark this cell with X. Row 8 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[107,2]] },
    // 189
    { hint: "Fill this cell. The filled cell at D8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[123,1]] },
    // 190
    { hint: "Mark this cell with X. Column 4 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[183,2]] },
    // 191
    { hint: "Mark this cell with X. Column 4 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[198,2]] },
    // 192
    { hint: "Fill this cell. Row 14 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[196,1]] },
    // 193
    { hint: "Fill this cell. Row 14 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[197,1]] },
    // 194
    { hint: "Fill this cell. The filled cell at D9 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[122,1]] },
    // 195
    { hint: "Mark this cell with X. Row 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[121,2]] },
    // 196
    { hint: "Fill this cell. The filled cell at C9 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[137,1]] },
    // 197
    { hint: "Mark this cell with X. Row 10 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[136,2]] },
    // 198
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[167,2]] },
    // 199
    { hint: "Fill this cell. Row 12 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[166,1]] },
    // 200
    { hint: "Fill this cell. The filled cell at B12 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[181,1]] },
    // 201
    { hint: "Mark this cell with X. Row 13 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[182,2]] },
    // 202
    { hint: "Mark this cell with X. Column 2 already contains 8 filled cells, so no other cell in it can belong to the snake.",
      set: [[211,2]] },
    // 203
    { hint: "Fill this cell. Row 15 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[212,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

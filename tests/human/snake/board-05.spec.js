// Snake, board 05 (size 15), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake', 5, {
  size: 15,
  id: 'eyJ2IjoxLCJnIjoic25ha2UiLCJkIjp7InMiOjE1LCJwIjpbWzEwLDExXSxbMTAsMTBdLFs5LDEwXSxbOCwxMF0sWzgsMTFdLFs4LDEyXSxbNywxMl0sWzcsMTNdLFs2LDEzXSxbNSwxM10sWzUsMTRdLFs0LDE0XSxbMywxNF0sWzIsMTRdLFsxLDE0XSxbMSwxM10sWzEsMTJdLFswLDEyXSxbMCwxMV0sWzAsMTBdLFsxLDEwXSxbMiwxMF0sWzIsOV0sWzIsOF0sWzIsN10sWzEsN10sWzEsNl0sWzEsNV0sWzEsNF0sWzAsNF0sWzAsM10sWzAsMl0sWzEsMl0sWzIsMl0sWzIsMV0sWzMsMV0sWzQsMV0sWzUsMV0sWzUsMF0sWzYsMF0sWzcsMF0sWzcsMV0sWzgsMV0sWzksMV0sWzksMF0sWzEwLDBdLFsxMSwwXSxbMTEsMV0sWzEyLDFdLFsxMiwyXSxbMTMsMl0sWzEzLDNdLFsxNCwzXSxbMTQsNF0sWzE0LDVdLFsxNCw2XSxbMTQsN10sWzE0LDhdXX19',
  steps: [
    // 1
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: K11 gets X-marked; M11 gets X-marked; L12 gets X-marked; K12 gets X-marked; M12 gets X-marked; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[146,2]] },
    // 2
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules force: K10 gets X-marked; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[160,1]] },
    // 3
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[162,2]] },
    // 4
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[147,2]] },
    // 5
    { hint: "Mark this cell with X. The head already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[176,2]] },
    // 6
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[177,2]] },
    // 7
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: I1 gets X-marked; I2 gets X-marked; I3 gets X-marked; I4 gets X-marked; I5 gets X-marked; I6 gets X-marked; … and 9 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[203,2]] },
    // 8
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules force: H14 gets X-marked; J15 gets filled; J1 gets X-marked; J2 gets X-marked; J3 gets X-marked; J4 gets X-marked; … and 11 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[217,1]] },
    // 9
    { hint: "Mark this cell with X. The tail already has its 1 allowed connection — filling this cell would over-connect it.",
      set: [[219,2]] },
    // 10
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[204,2]] },
    // 11
    { hint: "Fill this cell. Suppose this cell were marked empty. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[131,1]] },
    // 12
    { hint: "Fill this cell. Suppose this cell were marked empty. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[145,1]] },
    // 13
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[159,2]] },
    // 14
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[175,2]] },
    // 15
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[174,2]] },
    // 16
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: A11 gets X-marked; B11 gets X-marked; C11 gets X-marked; D11 gets X-marked; E11 gets X-marked; F11 gets X-marked; … and 6 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[163,2]] },
    // 17
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: I1 gets X-marked because a structural rule forces it; I2 gets X-marked because a structural rule forces it; I3 gets X-marked because a structural rule forces it; I4 gets X-marked because a structural rule forces it; I5 gets X-marked because a structural rule forces it; I6 gets X-marked because a structural rule forces it; … and a few more like that; but then Row 13 ends up with 3 filled cells when its clue only allows 2. So this cell must be empty.",
      set: [[188,2]] },
    // 18
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: L1 gets X-marked because a structural rule forces it; L2 gets X-marked because a structural rule forces it; L3 gets X-marked because a structural rule forces it; L4 gets X-marked because a structural rule forces it; L5 gets X-marked because a structural rule forces it; L6 gets X-marked because a structural rule forces it; … and a few more like that; but then Row 13 ends up with 3 filled cells when its clue only allows 2. So this cell must be empty.",
      set: [[191,2]] },
    // 19
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: G15 gets X-marked; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[202,2]] },
    // 20
    { hint: "Fill this cell. The filled cell at H15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[216,1]] },
    // 21
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: K14 gets filled because the snake has only one legal way to extend here; L15 gets filled because the snake has only one legal way to extend here; L1 gets X-marked because a structural rule forces it; L2 gets X-marked because a structural rule forces it; L3 gets X-marked because a structural rule forces it; L4 gets X-marked because a structural rule forces it; … and a few more like that; but then Row 14 ends up with 3 filled cells when its clue only allows 2. So this cell must be empty.",
      set: [[220,2]] },
    // 22
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: L1 gets X-marked; L2 gets X-marked; L3 gets X-marked; L4 gets X-marked; L5 gets X-marked; L6 gets X-marked; … and 3 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[116,2]] },
    // 23
    { hint: "Fill this cell. The filled cell at L9 needs 2 more snake connections, and only 2 legal neighbours remain — so this cell must continue the snake.",
      set: [[130,1]] },
    // 24
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[115,2]] },
    // 25
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[129,2]] },
    // 26
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[114,2]] },
    // 27
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[144,2]] },
    // 28
    { hint: "Fill this cell. The filled cell at L9 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[132,1]] },
    // 29
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: N9 gets filled; O10 gets filled; A9 gets X-marked; B9 gets X-marked; C9 gets X-marked; D9 gets X-marked; … and 29 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[148,2]] },
    // 30
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: A11 gets X-marked; B11 gets X-marked; C11 gets X-marked; D11 gets X-marked; E11 gets X-marked; F11 gets X-marked; … and 16 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[158,2]] },
    // 31
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: A11 gets X-marked; B11 gets X-marked; C11 gets X-marked; … plus a few more; Now look at cell N14 — it's still undecided, but every choice breaks the rules: • if you fill it, Row 15 ends up with 7 filled cells when its clue only allows 6; • if you mark it empty, a contradiction with one of the rules appears. Both options for (14, 14) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[164,2]] },
    // 32
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: I1 gets X-marked; I2 gets X-marked; I3 gets X-marked; I4 gets X-marked; I5 gets X-marked; I6 gets X-marked; … and 5 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[173,2]] },
    // 33
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: N13 gets filled; O12 gets filled; A12 gets X-marked; B12 gets X-marked; C12 gets X-marked; D12 gets X-marked; … and 5 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[178,2]] },
    // 34
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: H12 gets filled because the snake has only one legal way to extend here; G13 gets filled because the snake has only one legal way to extend here; A13 gets X-marked because a structural rule forces it; B13 gets X-marked because a structural rule forces it; C13 gets X-marked because a structural rule forces it; D13 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[187,2]] },
    // 35
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: J1 gets X-marked; J2 gets X-marked; J3 gets X-marked; J4 gets X-marked; J5 gets X-marked; J6 gets X-marked; … and 1 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[189,2]] },
    // 36
    { hint: "Mark this cell with X. Suppose this cell were filled. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[190,2]] },
    // 37
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: M14 gets filled because the snake has only one legal way to extend here; N13 gets filled because the snake has only one legal way to extend here; A13 gets X-marked because a structural rule forces it; B13 gets X-marked because a structural rule forces it; C13 gets X-marked because a structural rule forces it; D13 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[192,2]] },
    // 38
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: G1 gets X-marked; G2 gets X-marked; G3 gets X-marked; G4 gets X-marked; G5 gets X-marked; G6 gets X-marked; … and 41 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[201,2]] },
    // 39
    { hint: "Fill this cell. The filled cell at G15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[215,1]] },
    // 40
    { hint: "Mark this cell with X. Suppose this cell were filled. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[205,2]] },
    // 41
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: L1 gets X-marked because a structural rule forces it; L2 gets X-marked because a structural rule forces it; L3 gets X-marked because a structural rule forces it; L4 gets X-marked because a structural rule forces it; L5 gets X-marked because a structural rule forces it; L6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[206,2]] },
    // 42
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: L1 gets X-marked; L2 gets X-marked; L3 gets X-marked; L4 gets X-marked; L5 gets X-marked; L6 gets X-marked; … and 1 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[221,2]] },
    // 43
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: L1 gets X-marked because a structural rule forces it; L2 gets X-marked because a structural rule forces it; L3 gets X-marked because a structural rule forces it; L4 gets X-marked because a structural rule forces it; L5 gets X-marked because a structural rule forces it; L6 gets X-marked because a structural rule forces it; … and a few more like that; but then Row 7 ends up with 3 filled cells when its clue only allows 2. So this cell must be empty.",
      set: [[101,2]] },
    // 44
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules force: N9 gets filled; A9 gets X-marked; B9 gets X-marked; C9 gets X-marked; D9 gets X-marked; E9 gets X-marked; … and 7 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[117,1]] },
    // 45
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[133,2]] },
    // 46
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: I1 gets X-marked because a structural rule forces it; I2 gets X-marked because a structural rule forces it; I3 gets X-marked because a structural rule forces it; I4 gets X-marked because a structural rule forces it; I5 gets X-marked because a structural rule forces it; I6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[143,2]] },
    // 47
    { hint: "Mark this cell with X. Suppose this cell were filled. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[149,2]] },
    // 48
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A11 gets X-marked because a structural rule forces it; B11 gets X-marked because a structural rule forces it; C11 gets X-marked because a structural rule forces it; D11 gets X-marked because a structural rule forces it; E11 gets X-marked because a structural rule forces it; F11 gets X-marked because a structural rule forces it; … and a few more like that; but then Column 8 ends up with 4 filled cells when its clue only allows 3. So this cell must be empty.",
      set: [[157,2]] },
    // 49
    { hint: "Mark this cell with X. Suppose this cell were filled. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[172,2]] },
    // 50
    { hint: "Mark this cell with X. Suppose this cell were filled. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[179,2]] },
    // 51
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: G1 gets X-marked because a structural rule forces it; G2 gets X-marked because a structural rule forces it; G3 gets X-marked because a structural rule forces it; G4 gets X-marked because a structural rule forces it; G5 gets X-marked because a structural rule forces it; G6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[186,2]] },
    // 52
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: N14 gets filled; O13 gets filled; A13 gets X-marked; B13 gets X-marked; C13 gets X-marked; D13 gets X-marked; … and 3 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[193,2]] },
    // 53
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: F1 gets X-marked; F2 gets X-marked; F3 gets X-marked; F4 gets X-marked; F5 gets X-marked; F6 gets X-marked; … and 18 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[200,2]] },
    // 54
    { hint: "Fill this cell. The filled cell at F15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[214,1]] },
    // 55
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: M15 gets filled because the snake has only one legal way to extend here; N14 gets filled because the snake has only one legal way to extend here; A14 gets X-marked because a structural rule forces it; B14 gets X-marked because a structural rule forces it; C14 gets X-marked because a structural rule forces it; D14 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[207,2]] },
    // 56
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: A15 gets X-marked; B15 gets X-marked; C15 gets X-marked; D15 gets X-marked; N15 gets X-marked; O15 gets X-marked; … and 2 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[222,2]] },
    // 57
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: L1 gets X-marked; L2 gets X-marked; L3 gets X-marked; L4 gets X-marked; L5 gets X-marked; K6 gets filled; … and 1 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[86,2]] },
    // 58
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: K6 gets filled because the snake has only one legal way to extend here; J7 gets filled because the snake has only one legal way to extend here; A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[100,2]] },
    // 59
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: N8 gets X-marked; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[102,2]] },
    // 60
    { hint: "Fill this cell. The filled cell at M8 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[118,1]] },
    // 61
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A9 gets X-marked because a structural rule forces it; B9 gets X-marked because a structural rule forces it; C9 gets X-marked because a structural rule forces it; D9 gets X-marked because a structural rule forces it; E9 gets X-marked because a structural rule forces it; F9 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[128,2]] },
    // 62
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: A9 gets X-marked; B9 gets X-marked; C9 gets X-marked; D9 gets X-marked; E9 gets X-marked; F9 gets X-marked; … and 2 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[134,2]] },
    // 63
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: H9 gets filled because the snake has only one legal way to extend here; G10 gets filled because the snake has only one legal way to extend here; A9 gets X-marked because a structural rule forces it; B9 gets X-marked because a structural rule forces it; C9 gets X-marked because a structural rule forces it; D9 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[142,2]] },
    // 64
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: A11 gets X-marked; B11 gets X-marked; C11 gets X-marked; D11 gets X-marked; E11 gets X-marked; F11 gets X-marked; … and 13 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[156,2]] },
    // 65
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: G1 gets X-marked; G2 gets X-marked; G3 gets X-marked; G4 gets X-marked; G5 gets X-marked; G6 gets X-marked; … and 4 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[171,2]] },
    // 66
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: F1 gets X-marked because a structural rule forces it; F2 gets X-marked because a structural rule forces it; F3 gets X-marked because a structural rule forces it; F4 gets X-marked because a structural rule forces it; F5 gets X-marked because a structural rule forces it; F6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[185,2]] },
    // 67
    { hint: "Mark this cell with X. Suppose this cell were filled. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[194,2]] },
    // 68
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: D15 gets X-marked; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[199,2]] },
    // 69
    { hint: "Fill this cell. The filled cell at E15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[213,1]] },
    // 70
    { hint: "Mark this cell with X. Row 15 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[210,2]] },
    // 71
    { hint: "Mark this cell with X. Row 15 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[211,2]] },
    // 72
    { hint: "Mark this cell with X. Row 15 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[212,2]] },
    // 73
    { hint: "Mark this cell with X. Row 15 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[223,2]] },
    // 74
    { hint: "Mark this cell with X. Row 15 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[224,2]] },
    // 75
    { hint: "Fill this cell. The filled cell at D15 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[198,1]] },
    // 76
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: A14 gets X-marked; B14 gets X-marked; C14 gets X-marked; O14 gets X-marked; D13 gets filled; D1 gets X-marked; … and 11 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[208,2]] },
    // 77
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: L1 gets X-marked because a structural rule forces it; L2 gets X-marked because a structural rule forces it; L3 gets X-marked because a structural rule forces it; L4 gets X-marked because a structural rule forces it; K5 gets filled because the snake has only one legal way to extend here; M5 gets filled because the snake has only one legal way to extend here; but then Row 5 ends up with 3 filled cells when its clue only allows 2. So this cell must be empty.",
      set: [[71,2]] },
    // 78
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: K5 gets filled because the snake has only one legal way to extend here; J6 gets filled because the snake has only one legal way to extend here; J1 gets X-marked because a structural rule forces it; J2 gets X-marked because a structural rule forces it; J3 gets X-marked because a structural rule forces it; J4 gets X-marked because a structural rule forces it; … and a few more like that; but then a 2×2 block of snake cells forms. So this cell must be empty.",
      set: [[85,2]] },
    // 79
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: M5 gets filled because the snake has only one legal way to extend here; N6 gets filled because the snake has only one legal way to extend here; M1 gets X-marked because a structural rule forces it; M2 gets X-marked because a structural rule forces it; M3 gets X-marked because a structural rule forces it; M4 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[87,2]] },
    // 80
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: J1 gets X-marked because a structural rule forces it; J2 gets X-marked because a structural rule forces it; J3 gets X-marked because a structural rule forces it; J4 gets X-marked because a structural rule forces it; J5 gets X-marked because a structural rule forces it; J6 gets X-marked because a structural rule forces it; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[99,2]] },
    // 81
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules force: O8 gets filled; O7 gets filled; O6 gets filled; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[103,1]] },
    // 82
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[119,2]] },
    // 83
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: I1 gets X-marked because a structural rule forces it; I2 gets X-marked because a structural rule forces it; I3 gets X-marked because a structural rule forces it; I4 gets X-marked because a structural rule forces it; I5 gets X-marked because a structural rule forces it; I6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[113,2]] },
    // 84
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A9 gets X-marked because a structural rule forces it; B9 gets X-marked because a structural rule forces it; C9 gets X-marked because a structural rule forces it; D9 gets X-marked because a structural rule forces it; E9 gets X-marked because a structural rule forces it; F9 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[127,2]] },
    // 85
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: G1 gets X-marked because a structural rule forces it; G2 gets X-marked because a structural rule forces it; G3 gets X-marked because a structural rule forces it; G4 gets X-marked because a structural rule forces it; G5 gets X-marked because a structural rule forces it; G6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[141,2]] },
    // 86
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: A11 gets X-marked; B11 gets X-marked; C11 gets X-marked; D11 gets X-marked; E11 gets X-marked; F1 gets X-marked; … and 12 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[155,2]] },
    // 87
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: F1 gets X-marked; F2 gets X-marked; F3 gets X-marked; F4 gets X-marked; F5 gets X-marked; F6 gets X-marked; … and 4 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[170,2]] },
    // 88
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: E12 gets filled because the snake has only one legal way to extend here; D13 gets filled because the snake has only one legal way to extend here; A13 gets X-marked because a structural rule forces it; B13 gets X-marked because a structural rule forces it; C13 gets X-marked because a structural rule forces it; D1 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[184,2]] },
    // 89
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: A14 gets X-marked; B14 gets X-marked; C14 gets X-marked; D13 gets filled; D1 gets X-marked; D2 gets X-marked; … and 15 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[209,2]] },
    // 90
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: L1 gets X-marked because a structural rule forces it; L2 gets X-marked because a structural rule forces it; L3 gets X-marked because a structural rule forces it; K4 gets filled because the snake has only one legal way to extend here; M4 gets filled because the snake has only one legal way to extend here; but then Row 4 ends up with 3 filled cells when its clue only allows 2. So this cell must be empty.",
      set: [[56,2]] },
    // 91
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: K4 gets filled; J5 gets filled; A5 gets X-marked; … plus a few more; Now look at cell O1 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (1, 15) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[70,2]] },
    // 92
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: M4 gets filled because the snake has only one legal way to extend here; N5 gets filled because the snake has only one legal way to extend here; A5 gets X-marked because a structural rule forces it; B5 gets X-marked because a structural rule forces it; C5 gets X-marked because a structural rule forces it; D5 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[72,2]] },
    // 93
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: J1 gets X-marked because a structural rule forces it; J2 gets X-marked because a structural rule forces it; J3 gets X-marked because a structural rule forces it; J4 gets X-marked because a structural rule forces it; J5 gets X-marked because a structural rule forces it; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[84,2]] },
    // 94
    { hint: "Fill this cell. Suppose this cell were marked empty. The obvious rules force: O7 gets filled; A7 gets X-marked; B7 gets X-marked; C7 gets X-marked; D7 gets X-marked; E7 gets X-marked; … and 6 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell marked empty. So it must be part of the snake.",
      set: [[88,1]] },
    // 95
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[104,2]] },
    // 96
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; E7 gets X-marked because a structural rule forces it; F7 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[98,2]] },
    // 97
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: H7 gets filled because the snake has only one legal way to extend here; G8 gets filled because the snake has only one legal way to extend here; A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[112,2]] },
    // 98
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A9 gets X-marked because a structural rule forces it; B9 gets X-marked because a structural rule forces it; C9 gets X-marked because a structural rule forces it; D9 gets X-marked because a structural rule forces it; E9 gets X-marked because a structural rule forces it; F9 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[126,2]] },
    // 99
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: F1 gets X-marked because a structural rule forces it; F2 gets X-marked because a structural rule forces it; F3 gets X-marked because a structural rule forces it; F4 gets X-marked because a structural rule forces it; F5 gets X-marked because a structural rule forces it; F6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[140,2]] },
    // 100
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A11 gets X-marked because a structural rule forces it; B11 gets X-marked because a structural rule forces it; C11 gets X-marked because a structural rule forces it; D11 gets X-marked because a structural rule forces it; E10 gets filled because the snake has only one legal way to extend here; E12 gets filled because the snake has only one legal way to extend here; but then Column 5 ends up with 4 filled cells when its clue only allows 3. So this cell must be empty.",
      set: [[154,2]] },
    // 101
    { hint: "Mark this cell with X. Suppose this cell were filled. No single rule fires from this state immediately. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[169,2]] },
    // 102
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: D1 gets X-marked; D2 gets X-marked; D3 gets X-marked; D4 gets X-marked; D5 gets X-marked; D6 gets X-marked; … and 13 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[183,2]] },
    // 103
    { hint: "Fill this cell. The filled cell at D14 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[197,1]] },
    // 104
    { hint: "Mark this cell with X. Row 14 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[195,2]] },
    // 105
    { hint: "Mark this cell with X. Row 14 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[196,2]] },
    // 106
    { hint: "Fill this cell. The filled cell at C14 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[182,1]] },
    // 107
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: L1 gets X-marked; L2 gets X-marked; K3 gets filled; M3 gets filled; From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[41,2]] },
    // 108
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: K3 gets filled because the snake has only one legal way to extend here; J4 gets filled because the snake has only one legal way to extend here; A4 gets X-marked because a structural rule forces it; B4 gets X-marked because a structural rule forces it; C4 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; … and a few more like that; but then Column 14 ends up with 5 filled cells when its clue only allows 4. So this cell must be empty.",
      set: [[55,2]] },
    // 109
    { hint: "Fill this cell. Column 11 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[10,1]] },
    // 110
    { hint: "Fill this cell. Column 11 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[25,1]] },
    // 111
    { hint: "Fill this cell. Column 11 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[40,1]] },
    // 112
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[24,2]] },
    // 113
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[26,2]] },
    // 114
    { hint: "Fill this cell. Column 12 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[11,1]] },
    // 115
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[9,2]] },
    // 116
    { hint: "Fill this cell. The filled cell at L1 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[12,1]] },
    // 117
    { hint: "Fill this cell. The filled cell at K3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[39,1]] },
    // 118
    { hint: "Mark this cell with X. Column 10 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[54,2]] },
    // 119
    { hint: "Mark this cell with X. Column 10 already contains 1 filled cell, so no other cell in it can belong to the snake.",
      set: [[69,2]] },
    // 120
    { hint: "Fill this cell. The filled cell at J3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[38,1]] },
    // 121
    { hint: "Mark this cell with X. Column 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[8,2]] },
    // 122
    { hint: "Mark this cell with X. Column 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[23,2]] },
    // 123
    { hint: "Mark this cell with X. Column 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[53,2]] },
    // 124
    { hint: "Mark this cell with X. Column 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[68,2]] },
    // 125
    { hint: "Mark this cell with X. Column 9 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[83,2]] },
    // 126
    { hint: "Fill this cell. The filled cell at I3 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[37,1]] },
    // 127
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: M2 gets X-marked because a structural rule forces it; M3 gets X-marked because a structural rule forces it; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[57,2]] },
    // 128
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: N1 gets X-marked because a structural rule forces it; N2 gets X-marked because a structural rule forces it; N3 gets X-marked because a structural rule forces it; N4 gets X-marked because a structural rule forces it; O6 gets X-marked because an adjacent snake cell is already at its max connections; O1 gets filled because every undecided cell in its row or column must be filled; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[73,2]] },
    // 129
    { hint: "Fill this cell. The filled cell at N6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[89,1]] },
    // 130
    { hint: "Fill this cell. The filled cell at O6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[74,1]] },
    // 131
    { hint: "Fill this cell. The filled cell at O5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[59,1]] },
    // 132
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; E7 gets X-marked because a structural rule forces it; F7 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[97,2]] },
    // 133
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: G1 gets X-marked because a structural rule forces it; G2 gets X-marked because a structural rule forces it; G3 gets X-marked because a structural rule forces it; G4 gets X-marked because a structural rule forces it; G5 gets X-marked because a structural rule forces it; G6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[111,2]] },
    // 134
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A9 gets X-marked because a structural rule forces it; B9 gets X-marked because a structural rule forces it; C9 gets X-marked because a structural rule forces it; D9 gets X-marked because a structural rule forces it; E9 gets X-marked because a structural rule forces it; F1 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[125,2]] },
    // 135
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: E9 gets filled because the snake has only one legal way to extend here; D10 gets filled because the snake has only one legal way to extend here; A9 gets X-marked because a structural rule forces it; B9 gets X-marked because a structural rule forces it; C9 gets X-marked because a structural rule forces it; D9 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[139,2]] },
    // 136
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A11 gets X-marked because a structural rule forces it; B11 gets X-marked because a structural rule forces it; C11 gets X-marked because a structural rule forces it; D1 gets X-marked because a structural rule forces it; D2 gets X-marked because a structural rule forces it; D3 gets X-marked because a structural rule forces it; … and a few more like that; but then Row 9 ends up with 5 filled cells when its clue only allows 4. So this cell must be empty.",
      set: [[153,2]] },
    // 137
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: D1 gets X-marked; D2 gets X-marked; D3 gets X-marked; … plus a few more; Now look at cell A13 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, two snake cells touch diagonally with both corner cells already known empty. Both options for (13, 1) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[168,2]] },
    // 138
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: M2 gets X-marked because a structural rule forces it; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[42,2]] },
    // 139
    { hint: "Fill this cell. Column 13 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[27,1]] },
    // 140
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[13,2]] },
    // 141
    { hint: "Fill this cell. The filled cell at M2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[28,1]] },
    // 142
    { hint: "Mark this cell with X. Column 14 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[43,2]] },
    // 143
    { hint: "Mark this cell with X. Column 14 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[58,2]] },
    // 144
    { hint: "Fill this cell. The filled cell at N2 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[29,1]] },
    // 145
    { hint: "Fill this cell. The filled cell at O4 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[44,1]] },
    // 146
    { hint: "Mark this cell with X. Column 15 already contains 5 filled cells, so no other cell in it can belong to the snake.",
      set: [[14,2]] },
    // 147
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: H1 gets X-marked because a structural rule forces it; H2 gets X-marked because a structural rule forces it; H4 gets X-marked because a structural rule forces it; H5 gets X-marked because a structural rule forces it; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[82,2]] },
    // 148
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; E7 gets X-marked because a structural rule forces it; F7 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[96,2]] },
    // 149
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: F1 gets X-marked because a structural rule forces it; F2 gets X-marked because a structural rule forces it; F3 gets X-marked because a structural rule forces it; F4 gets X-marked because a structural rule forces it; F5 gets X-marked because a structural rule forces it; F6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[110,2]] },
    // 150
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A9 gets X-marked because a structural rule forces it; B9 gets X-marked because a structural rule forces it; C9 gets X-marked because a structural rule forces it; D9 gets X-marked because a structural rule forces it; E8 gets filled because the snake has only one legal way to extend here; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[124,2]] },
    // 151
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: D1 gets X-marked because a structural rule forces it; D2 gets X-marked because a structural rule forces it; D3 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; D5 gets X-marked because a structural rule forces it; D6 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[138,2]] },
    // 152
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules force: A11 gets X-marked; B11 gets X-marked; C10 gets filled; C12 gets filled; C1 gets X-marked; C2 gets X-marked; … and 17 more. From here no further single-step deduction settles every cell, but the global combination of clues and the touch rule has no completion that keeps this cell filled. So it must be empty.",
      set: [[152,2]] },
    // 153
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: B13 gets X-marked because an adjacent snake cell is already at its max connections; B12 gets filled because the snake has only one legal way to extend here; A12 gets X-marked because a structural rule forces it; A13 gets filled because every undecided cell in its row or column must be filled; but then two snake cells touch diagonally with both corner cells already known empty. So this cell must be empty.",
      set: [[167,2]] },
    // 154
    { hint: "Fill this cell. Row 12 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[165,1]] },
    // 155
    { hint: "Fill this cell. Row 12 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[166,1]] },
    // 156
    { hint: "Fill this cell. The filled cell at C13 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[181,1]] },
    // 157
    { hint: "Mark this cell with X. Row 13 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[180,2]] },
    // 158
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[151,2]] },
    // 159
    { hint: "Fill this cell. Row 11 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[150,1]] },
    // 160
    { hint: "Fill this cell. The filled cell at A11 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[135,1]] },
    // 161
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A5 gets X-marked because a structural rule forces it; B5 gets X-marked because a structural rule forces it; C5 gets X-marked because a structural rule forces it; D5 gets X-marked because a structural rule forces it; E5 gets X-marked because a structural rule forces it; F5 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[67,2]] },
    // 162
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: G1 gets X-marked because a structural rule forces it; G2 gets X-marked because a structural rule forces it; G3 gets X-marked because a structural rule forces it; G4 gets X-marked because a structural rule forces it; G5 gets X-marked because a structural rule forces it; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[81,2]] },
    // 163
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; E7 gets X-marked because a structural rule forces it; F1 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[95,2]] },
    // 164
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: E7 gets filled because the snake has only one legal way to extend here; D8 gets filled because the snake has only one legal way to extend here; A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[109,2]] },
    // 165
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A9 gets X-marked because a structural rule forces it; B9 gets X-marked because a structural rule forces it; C9 gets X-marked because a structural rule forces it; D1 gets X-marked because a structural rule forces it; D2 gets X-marked because a structural rule forces it; D3 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[123,2]] },
    // 166
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: B10 gets X-marked because a structural rule forces it; C9 gets filled because the snake has only one legal way to extend here; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[137,2]] },
    // 167
    { hint: "Fill this cell. Row 10 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[136,1]] },
    // 168
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[120,2]] },
    // 169
    { hint: "Fill this cell. The filled cell at B10 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[121,1]] },
    // 170
    { hint: "Mark this cell with X. Row 9 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[122,2]] },
    // 171
    { hint: "Fill this cell. The filled cell at B9 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[106,1]] },
    // 172
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A4 gets X-marked because a structural rule forces it; B4 gets X-marked because a structural rule forces it; C4 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; E4 gets X-marked because a structural rule forces it; F4 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[52,2]] },
    // 173
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A5 gets X-marked because a structural rule forces it; B5 gets X-marked because a structural rule forces it; C5 gets X-marked because a structural rule forces it; D5 gets X-marked because a structural rule forces it; E5 gets X-marked because a structural rule forces it; F5 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[66,2]] },
    // 174
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: F1 gets X-marked because a structural rule forces it; F2 gets X-marked because a structural rule forces it; F3 gets X-marked because a structural rule forces it; F4 gets X-marked because a structural rule forces it; F5 gets X-marked because a structural rule forces it; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[80,2]] },
    // 175
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; D7 gets X-marked because a structural rule forces it; E6 gets filled because the snake has only one legal way to extend here; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[94,2]] },
    // 176
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A8 gets X-marked because a structural rule forces it; C8 gets X-marked because a structural rule forces it; D1 gets X-marked because a structural rule forces it; D2 gets X-marked because a structural rule forces it; D3 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[108,2]] },
    // 177
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A4 gets X-marked because a structural rule forces it; B4 gets X-marked because a structural rule forces it; C4 gets X-marked because a structural rule forces it; D4 gets X-marked because a structural rule forces it; E4 gets X-marked because a structural rule forces it; F4 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[51,2]] },
    // 178
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A5 gets X-marked because a structural rule forces it; B5 gets X-marked because a structural rule forces it; C5 gets X-marked because a structural rule forces it; D5 gets X-marked because a structural rule forces it; E5 gets X-marked because a structural rule forces it; F1 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[65,2]] },
    // 179
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: E5 gets filled because the snake has only one legal way to extend here; D6 gets filled because the snake has only one legal way to extend here; A5 gets X-marked because a structural rule forces it; B5 gets X-marked because a structural rule forces it; C5 gets X-marked because a structural rule forces it; D5 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[79,2]] },
    // 180
    { hint: "Mark this cell with X. Suppose this cell were filled. Walking through the simple rules: A7 gets X-marked because a structural rule forces it; B7 gets X-marked because a structural rule forces it; C7 gets X-marked because a structural rule forces it; D1 gets X-marked because a structural rule forces it; D2 gets X-marked because a structural rule forces it; D3 gets X-marked because a structural rule forces it; … and a few more like that; but then a contradiction with one of the rules appears. So this cell must be empty.",
      set: [[93,2]] },
    // 181
    { hint: "Mark this cell with X. Suppose this cell were filled. The obvious rules first force: A8 gets X-marked; B7 gets X-marked; C7 gets filled; … plus a few more; Now look at cell B6 — it's still undecided, but every choice breaks the rules: • if you fill it, a contradiction with one of the rules appears; • if you mark it empty, a contradiction with one of the rules appears. Both options for (6, 2) fail — so the original assumption is wrong, and this cell must be empty.",
      set: [[107,2]] },
    // 182
    { hint: "Fill this cell. Row 8 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[105,1]] },
    // 183
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[91,2]] },
    // 184
    { hint: "Mark this cell with X. A snake cell sits diagonally and both possible turn-corner cells are already marked empty — filling this cell would create an illegal diagonal contact.",
      set: [[92,2]] },
    // 185
    { hint: "Fill this cell. Row 7 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[90,1]] },
    // 186
    { hint: "Fill this cell. The filled cell at A7 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[75,1]] },
    // 187
    { hint: "Mark this cell with X. Column 1 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[0,2]] },
    // 188
    { hint: "Mark this cell with X. Column 1 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[15,2]] },
    // 189
    { hint: "Mark this cell with X. Column 1 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[30,2]] },
    // 190
    { hint: "Mark this cell with X. Column 1 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[45,2]] },
    // 191
    { hint: "Mark this cell with X. Column 1 already contains 6 filled cells, so no other cell in it can belong to the snake.",
      set: [[60,2]] },
    // 192
    { hint: "Fill this cell. The filled cell at A6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[76,1]] },
    // 193
    { hint: "Mark this cell with X. Row 6 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[77,2]] },
    // 194
    { hint: "Mark this cell with X. Row 6 already contains 4 filled cells, so no other cell in it can belong to the snake.",
      set: [[78,2]] },
    // 195
    { hint: "Fill this cell. The filled cell at B6 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[61,1]] },
    // 196
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[62,2]] },
    // 197
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[63,2]] },
    // 198
    { hint: "Mark this cell with X. Row 5 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[64,2]] },
    // 199
    { hint: "Fill this cell. The filled cell at B5 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[46,1]] },
    // 200
    { hint: "Mark this cell with X. Row 4 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[47,2]] },
    // 201
    { hint: "Mark this cell with X. Row 4 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[48,2]] },
    // 202
    { hint: "Mark this cell with X. Row 4 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[49,2]] },
    // 203
    { hint: "Mark this cell with X. Row 4 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[50,2]] },
    // 204
    { hint: "Fill this cell. Column 3 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[2,1]] },
    // 205
    { hint: "Fill this cell. Column 3 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[17,1]] },
    // 206
    { hint: "Fill this cell. Column 3 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[32,1]] },
    // 207
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[16,2]] },
    // 208
    { hint: "Mark this cell with X. The adjacent filled cell already has its 2 allowed connections — filling this cell would over-connect it.",
      set: [[18,2]] },
    // 209
    { hint: "Fill this cell. Row 2 needs 4 more filled cells, and exactly 4 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[19,1]] },
    // 210
    { hint: "Fill this cell. Row 2 needs 3 more filled cells, and exactly 3 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[20,1]] },
    // 211
    { hint: "Fill this cell. Row 2 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[21,1]] },
    // 212
    { hint: "Fill this cell. Row 2 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[22,1]] },
    // 213
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[5,2]] },
    // 214
    { hint: "Mark this cell with X. Column 6 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[35,2]] },
    // 215
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[6,2]] },
    // 216
    { hint: "Mark this cell with X. Column 7 already contains 2 filled cells, so no other cell in it can belong to the snake.",
      set: [[36,2]] },
    // 217
    { hint: "Mark this cell with X. Column 8 already contains 3 filled cells, so no other cell in it can belong to the snake.",
      set: [[7,2]] },
    // 218
    { hint: "Fill this cell. The filled cell at B4 needs 1 more snake connection, and only 1 legal neighbour remains — so this cell must continue the snake.",
      set: [[31,1]] },
    // 219
    { hint: "Mark this cell with X. Row 3 already contains 7 filled cells, so no other cell in it can belong to the snake.",
      set: [[33,2]] },
    // 220
    { hint: "Mark this cell with X. Row 3 already contains 7 filled cells, so no other cell in it can belong to the snake.",
      set: [[34,2]] },
    // 221
    { hint: "Mark this cell with X. Column 2 already contains 9 filled cells, so no other cell in it can belong to the snake.",
      set: [[1,2]] },
    // 222
    { hint: "Fill this cell. Row 1 needs 2 more filled cells, and exactly 2 cells are still undecided — so every undecided cell in it must be filled.",
      set: [[3,1]] },
    // 223
    { hint: "Fill this cell. Row 1 needs 1 more filled cell, and exactly 1 cell is still undecided — so every undecided cell in it must be filled.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

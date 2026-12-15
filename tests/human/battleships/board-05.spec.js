// Battleships, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('battleships', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiYmF0dGxlc2hpcHMiLCJkIjp7Im4iOjEwLCJyIjoiMiwxLDMsMCw0LDIsMCwyLDUsMSIsImMiOiI0LDAsMywyLDIsMiwzLDIsMCwyIiwiZyI6IjAwMDAwMDAyMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMjAyMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 2 has 1 ship cell. The rest is water.",
      set: [[10,2],[11,2],[13,2],[14,2],[15,2],[16,2],[17,2],[18,2],[19,2]] },
    // 2
    { hint: "Row 4 has no ship cells. The rest is water.",
      set: [[30,2],[31,2],[32,2],[33,2],[34,2],[35,2],[36,2],[37,2],[38,2],[39,2]] },
    // 3
    { hint: "Row 7 has no ship cells. The rest is water.",
      set: [[60,2],[61,2],[62,2],[63,2],[64,2],[65,2],[66,2],[67,2],[68,2],[69,2]] },
    // 4
    { hint: "Column 2 has no ship cells. The rest is water.",
      set: [[1,2],[21,2],[41,2],[51,2],[71,2],[81,2],[91,2]] },
    // 5
    { hint: "Column 9 has no ship cells. The rest is water.",
      set: [[8,2],[28,2],[48,2],[58,2],[78,2],[88,2],[98,2]] },
    // 6
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[3,2]] },
    // 7
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[23,2]] },
    // 8
    { hint: "Suppose D6 is a ship part.\nThen C6, E6, F6, G6, H6 and J6 are water cells, since row 6 has 2 ship cells. The rest is water.\nThen C5 and E5 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5, I5 and J5: Row 5 has 4 ship cells. The rest is water.\nThat is not possible, so D6 must be a water cell.",
      set: [[53,2]] },
    // 9
    { hint: "Suppose F6 is a ship part.\nThen C6, E6, G6, H6 and J6 are water cells, since row 6 has 2 ship cells. The rest is water.\nThen E5 and G5 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5, I5 and J5: Row 5 has 4 ship cells. The rest is water.\nThat is not possible, so F6 must be a water cell.",
      set: [[55,2]] },
    // 10
    { hint: "Suppose C10 is a ship part.\nThen A10, D10, E10, F10, G10, H10 and J10 are water cells, since row 10 has 1 ship cell. The rest is water.\nThen D9 is a water cell, since ships may not touch at a corner. This cell is water.\nThen D5 and D8 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen C6, E6, C9 and E9 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A9, B9, C9, D9, E9, F9, G9, H9, I9 and J9: Row 9 has 5 ship cells. The rest is water.\nThat is not possible, so C10 must be a water cell.",
      set: [[92,2]] },
    // 11
    { hint: "Suppose E10 is a ship part.\nThen A10, D10, F10, G10, H10 and J10 are water cells, since row 10 has 1 ship cell. The rest is water.\nThen D9 and F9 are water cells, since ships may not touch at a corner. This cell is water.\nThen A9, C9, E9, G9 and H9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen D5 and D8 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen E1, E3, E5, E6 and E8 are water cells, since column 5 has 2 ship cells. The rest is water.\nThen C6 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D8 and C9: Ships may not touch at a corner. This cell is water.\nThat is not possible, so E10 must be a water cell.",
      set: [[94,2]] },
    // 12
    { hint: "Suppose E8 is a ship part.\nThen D9 and F9 are water cells, since ships may not touch at a corner. This cell is water.\nThen A9, C9, E9, G9 and H9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen E1, E3, E5 and E6 are water cells, since column 5 has 2 ship cells. The rest is water.\nThen D8, F8, G8, H8, D10, F10, H10 and G10 are water cells, since ships may not touch at a corner. This cell is water.\nThen A5, C5, D5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen C1, C3, C6 and C8 are water cells, since column 3 has 3 ship cells. The rest is water.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8, D9 and D10: Column 4 has 2 ship cells. The rest is water.\nThat is not possible, so E8 must be a water cell.",
      set: [[74,2]] },
    // 13
    { hint: "No simple step is left. A ship part goes here.",
      set: [[2,1]] },
    // 14
    { hint: "Suppose C6 is a ship part.\nThen E6, G6, H6 and J6 are water cells, since row 6 has 2 ship cells. The rest is water.\nThen C3, C5, C8 and C9 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen D5 is a water cell, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5, I5 and J5: Row 5 has 4 ship cells. The rest is water.\nThat is not possible, so C6 must be a water cell.",
      set: [[52,2]] },
    // 15
    { hint: "Suppose F8 is a ship part.\nThen E9 and G9 are water cells, since ships may not touch at a corner. This cell is water.\nThen A9, C9, D9, F9 and H9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen C3, C5 and C8 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen F1, F3 and F10 are water cells, since column 6 has 2 ship cells. The rest is water.\nThen D8, G8, D10 and G10 are water cells, since ships may not touch at a corner. This cell is water.\nThen A5, D5, E5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen E6 and H6 are water cells, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a water cell.",
      set: [[75,2]] },
    // 16
    { hint: "Suppose C8 is a ship part.\nThen C3, C5 and C9 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen D9 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A5, D5, E5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen A9, E9, F9, G9 and H9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen E1, E3 and E6 are water cells, since column 5 has 2 ship cells. The rest is water.\nThen H6, D8, G8, H8, D10, F10, G10 and H10 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8, D9 and D10: Column 4 has 2 ship cells. The rest is water.\nThat is not possible, so C8 must be a water cell.",
      set: [[72,2]] },
    // 17
    { hint: "Suppose F10 is a ship part.\nThen A10, D10, G10, H10 and J10 are water cells, since row 10 has 1 ship cell. The rest is water.\nThen E9 and G9 are water cells, since ships may not touch at a corner. This cell is water.\nThen A9, C9, D9, F9 and H9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen C3 and C5 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen F1 and F3 are water cells, since column 6 has 2 ship cells. The rest is water.\nThen D8 and G8 are water cells, since ships may not touch at a corner. This cell is water.\nThen A5, D5, E5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen E6 and H6 are water cells, since ships may not touch at a corner. This cell is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F10 must be a water cell.",
      set: [[95,2]] },
    // 18
    { hint: "Suppose D10 is a ship part.\nThen A10, G10, H10 and J10 are water cells, since row 10 has 1 ship cell. The rest is water.\nThen C9 and E9 are water cells, since ships may not touch at a corner. This cell is water.\nThen A9, D9, F9, G9 and H9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen D5 and D8 are water cells, since column 4 has 2 ship cells. The rest is water.\nThen G8 and H8 are water cells, since ships may not touch at a corner. This cell is water.\nThen A5, C5, E5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen A8 and J8 are ship parts, since row 8 has 2 ship cells. They must fill the open cells.\nThen A1 and A3 are water cells, since column 1 has 4 ship cells. The rest is water.\nThen C3 is a water cell, since column 3 has 3 ship cells. The rest is water.\nThen H6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen H3 is a ship part, since column 8 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D10 must be a water cell.",
      set: [[93,2]] },
    // 19
    { hint: "Suppose D9 is a water cell.\nThen D5 and D8 are ship parts, since column 4 has 2 ship cells. They must fill the open cells.\nThen E6, C9 and E9 are water cells, since ships may not touch at a corner. This cell is water.\nNow a rule is broken at A9, B9, C9, D9, E9, F9, G9, H9, I9 and J9: Row 9 has 5 ship cells. The rest is water.\nThat is not possible, so D9 must be a ship part.",
      set: [[83,1]] },
    // 20
    { hint: "Suppose E6 is a ship part.\nThen G6, H6 and J6 are water cells, since row 6 has 2 ship cells. The rest is water.\nThen D5 is a water cell, since ships may not touch at a corner. This cell is water.\nThen A5, C5, E5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen C3 and C9 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen D8 is a ship part, since column 4 has 2 ship cells. They must fill the open cells.\nThen E1, E3 and E9 are water cells, since column 5 has 2 ship cells. The rest is water.\nThen A9, F9, G9 and H9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen G8, H8, G10 and H10 are water cells, since ships may not touch at a corner. This cell is water.\nThen H3 is a ship part, since column 8 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a water cell.",
      set: [[54,2]] },
    // 21
    { hint: "Suppose G8 is a ship part.\nThen F9 and H9 are water cells, since ships may not touch at a corner. This cell is water.\nThen A9, C9, E9 and G9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen C3 and C5 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen F1 and F3 are ship parts, since column 6 has 2 ship cells. They must fill the open cells.\nThen D8, H8 and H10 are water cells, since ships may not touch at a corner. This cell is water.\nThen A1, E1, G1 and J1 are water cells, since row 1 has 2 ship cells. The rest is water.\nThen A5, D5, E5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen E3 is a water cell, since column 5 has 2 ship cells. The rest is water.\nThen G3, G6 and G10 are water cells, since column 7 has 3 ship cells. The rest is water.\nThen H3 and H6 are ship parts, since column 8 has 2 ship cells. They must fill the open cells.\nNow a rule is broken at G5 and H6: Ships may not touch at a corner. This cell is water.\nThat is not possible, so G8 must be a water cell.",
      set: [[76,2]] },
    // 22
    { hint: "Suppose G10 is a ship part.\nThen A10, H10 and J10 are water cells, since row 10 has 1 ship cell. The rest is water.\nThen F9 and H9 are water cells, since ships may not touch at a corner. This cell is water.\nThen A9, C9, E9 and G9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen C3 and C5 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen F1 and F3 are ship parts, since column 6 has 2 ship cells. They must fill the open cells.\nThen D8 and H8 are water cells, since ships may not touch at a corner. This cell is water.\nThen A1, E1, G1 and J1 are water cells, since row 1 has 2 ship cells. The rest is water.\nThen A5, D5, E5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen A8 and J8 are ship parts, since row 8 has 2 ship cells. They must fill the open cells.\nThen A3 is a water cell, since column 1 has 4 ship cells. The rest is water.\nThen E3 is a water cell, since column 5 has 2 ship cells. The rest is water.\nThen G3 and G6 are water cells, since column 7 has 3 ship cells. The rest is water.\nThen H3 and H6 are ship parts, since column 8 has 2 ship cells. They must fill the open cells.\nNow a rule is broken at G5 and H6: Ships may not touch at a corner. This cell is water.\nThat is not possible, so G10 must be a water cell.",
      set: [[96,2]] },
    // 23
    { hint: "No simple step is left. A ship part goes here.",
      set: [[6,1]] },
    // 24
    { hint: "Row 1 has 2 ship cells. The rest is water.",
      set: [[0,2],[4,2],[5,2],[9,2]] },
    // 25
    { hint: "Column 6 has 2 ship cells. They must fill the open cells.",
      set: [[25,1],[85,1]] },
    // 26
    { hint: "Suppose D5 is a water cell.\nThen A5, C5, E5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen C3 and C9 are water cells, since column 3 has 3 ship cells. The rest is water.\nThen D8 is a ship part, since column 4 has 2 ship cells. They must fill the open cells.\nThen H6 and E9 are water cells, since ships may not touch at a corner. This cell is water.\nThen A9, G9 and H9 are ship parts, since row 9 has 5 ship cells. They must fill the open cells.\nThen E3 is a ship part, since column 5 has 2 ship cells. They must fill the open cells.\nThen G3 and G6 are water cells, since column 7 has 3 ship cells. The rest is water.\nThen H8 and H10 are water cells, since ships may not touch at a corner. This cell is water.\nThen J6 is a ship part, since row 6 has 2 ship cells. They must fill the open cells.\nThen H3 is a ship part, since column 8 has 2 ship cells. They must fill the open cells.\nThen A3 and J3 are water cells, since row 3 has 3 ship cells. The rest is water.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a ship part.",
      set: [[43,1]] },
    // 27
    { hint: "Column 4 has 2 ship cells. The rest is water.",
      set: [[73,2]] },
    // 28
    { hint: "No simple step is left. A ship part goes here.",
      set: [[26,1]] },
    // 29
    { hint: "No simple step is left. A ship part goes here.",
      set: [[27,1]] },
    // 30
    { hint: "Row 3 has 3 ship cells. The rest is water.",
      set: [[20,2],[22,2],[24,2],[29,2]] },
    // 31
    { hint: "Column 5 has 2 ship cells. They must fill the open cells.",
      set: [[44,1],[84,1]] },
    // 32
    { hint: "Suppose A9 is a water cell.\nThen A5, A8 and A10 are ship parts, since column 1 has 4 ship cells. They must fill the open cells.\nThen H10 and J10 are water cells, since row 10 has 1 ship cell. The rest is water.\nThen J6 and J8 are ship parts, since column 10 has 2 ship cells. They must fill the open cells.\nThen G6 and H6 are water cells, since row 6 has 2 ship cells. The rest is water.\nThen H8 is a water cell, since row 8 has 2 ship cells. The rest is water.\nThen H9 is a ship part, since column 8 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a ship part.",
      set: [[80,1]] },
    // 33
    { hint: "Suppose H9 is a ship part.\nThen C9 and G9 are water cells, since row 9 has 5 ship cells. The rest is water.\nThen C5 is a ship part, since column 3 has 3 ship cells. They must fill the open cells.\nThen H6, H8 and H10 are water cells, since column 8 has 2 ship cells. The rest is water.\nThen A8 and J8 are ship parts, since row 8 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H9 must be a water cell.",
      set: [[87,2]] },
    // 34
    { hint: "Suppose A5 is a water cell.\nThen C5 and G5 are ship parts, since row 5 has 4 ship cells. They must fill the open cells.\nThen A8 and A10 are ship parts, since column 1 has 4 ship cells. They must fill the open cells.\nThen C9 is a water cell, since column 3 has 3 ship cells. The rest is water.\nThen G6 and G9 are water cells, since column 7 has 3 ship cells. The rest is water.\nThen H6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen J6 is a ship part, since row 6 has 2 ship cells. They must fill the open cells.\nNow a rule is broken at A9, B9, C9, D9, E9, F9, G9, H9, I9 and J9: Row 9 has 5 ship cells. The rest is water.\nThat is not possible, so A5 must be a ship part.",
      set: [[40,1]] },
    // 35
    { hint: "Suppose G6 is a ship part.\nThen H6 and J6 are water cells, since row 6 has 2 ship cells. The rest is water.\nThen G5 and G9 are water cells, since column 7 has 3 ship cells. The rest is water.\nThen J8 and J10 are ship parts, since column 10 has 2 ship cells. They must fill the open cells.\nThen C5 is a ship part, since row 5 has 4 ship cells. They must fill the open cells.\nThen C9 is a ship part, since row 9 has 5 ship cells. They must fill the open cells.\nThen A10 and H10 are water cells, since row 10 has 1 ship cell. The rest is water.\nThen A8 is a ship part, since column 1 has 4 ship cells. They must fill the open cells.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7, C8, C9 and C10: Column 3 has 3 ship cells. The rest is water.\nThat is not possible, so G6 must be a water cell.",
      set: [[56,2]] },
    // 36
    { hint: "Suppose A8 is a water cell.\nThen H8 and J8 are ship parts, since row 8 has 2 ship cells. They must fill the open cells.\nThen A10 is a ship part, since column 1 has 4 ship cells. They must fill the open cells.\nThen H6 and H10 are water cells, since column 8 has 2 ship cells. The rest is water.\nThen G9 is a water cell, since ships may not touch at a corner. This cell is water.\nThen J6 is a ship part, since row 6 has 2 ship cells. They must fill the open cells.\nThen C9 is a ship part, since row 9 has 5 ship cells. They must fill the open cells.\nThen J10 is a water cell, since row 10 has 1 ship cell. The rest is water.\nThen C5 is a water cell, since column 3 has 3 ship cells. The rest is water.\nThen G5 is a ship part, since column 7 has 3 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a ship part.",
      set: [[70,1]] },
    // 37
    { hint: "Column 1 has 4 ship cells. The rest is water.",
      set: [[90,2]] },
    // 38
    { hint: "Suppose C5 is a water cell.\nThen G5 is a ship part, since row 5 has 4 ship cells. They must fill the open cells.\nThen C9 is a ship part, since column 3 has 3 ship cells. They must fill the open cells.\nThen G9 is a water cell, since column 7 has 3 ship cells. The rest is water.\nThen H6 is a water cell, since ships may not touch at a corner. This cell is water.\nThen J6 is a ship part, since row 6 has 2 ship cells. They must fill the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a ship part.",
      set: [[42,1]] },
    // 39
    { hint: "Row 5 has 4 ship cells. The rest is water.",
      set: [[46,2]] },
    // 40
    { hint: "Column 3 has 3 ship cells. The rest is water.",
      set: [[82,2]] },
    // 41
    { hint: "Row 9 has 5 ship cells. They must fill the open cells.",
      set: [[86,1]] },
    // 42
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[77,2]] },
    // 43
    { hint: "Row 8 has 2 ship cells. They must fill the open cells.",
      set: [[79,1]] },
    // 44
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[97,2]] },
    // 45
    { hint: "Row 10 has 1 ship cell. They must fill the open cells.",
      set: [[99,1]] },
    // 46
    { hint: "Column 8 has 2 ship cells. They must fill the open cells.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

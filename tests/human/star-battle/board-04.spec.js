// Star Battle, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjgsImsiOjIsImciOiIwMDIyMjIzMzAwMDIyMjMzMDAwMjIyMzMxMTExMTI0NDExMTE0NDQ0MTc3NjQ1NTQ3Nzc2NTU1NTc3NzY2NjU1In19',
  steps: [
    // 1
    { hint: "Suppose H2 is a star.\nThen G1, H1, G2, G3 and H3 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at G1, H1, G2, H2, G3 and H3: This region already has 2 stars. No more stars go there.\nThat is not possible, so H2 must stay empty.",
      set: [[15,2]] },
    // 2
    { hint: "Suppose G2 is a star.\nThen F1, G1, F2, H1, F3, G3 and H3 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at G1, H1, G2, H2, G3 and H3: This region already has 2 stars. No more stars go there.\nThat is not possible, so G2 must stay empty.",
      set: [[14,2]] },
    // 3
    { hint: "Suppose B2 is a star.\nThen A1, B1, A2, C1, C2, A3, B3 and C3 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A1, B1, A2, B2, C2, A3, B3 and C3: This region already has 2 stars. No more stars go there.\nThat is not possible, so B2 must stay empty.",
      set: [[9,2]] },
    // 4
    { hint: "Suppose B7 is a star.\nThen A6, B6, A7, C6, C7, A8, B8 and C8 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at B6, C6, A7, B7, C7, A8, B8 and C8: This region already has 2 stars. No more stars go there.\nThat is not possible, so B7 must stay empty.",
      set: [[49,2]] },
    // 5
    { hint: "Suppose E7 is a star.\nThen D6, E6, D7, F6, F7, D8, E8 and F8 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at D6, D7, D8, E8 and F8: This region already has 2 stars. No more stars go there.\nThat is not possible, so E7 must stay empty.",
      set: [[52,2]] },
    // 6
    { hint: "Suppose G7 is a star.\nThen F6, G6, F7, H6, H7, F8, G8 and H8 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at F6, G6, E7, F7, G7, H7, G8 and H8: This region already has 2 stars. No more stars go there.\nThat is not possible, so G7 must stay empty.",
      set: [[54,2]] },
    // 7
    { hint: "Suppose H4 is a star.\nThen G3, H3, G4, G5 and H5 are empty cells, since stars may not touch, not even at a corner.\nThen G1 and H1 are stars, since this region still needs stars, and only these cells are left.\nThen F1 and F2 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at G1, H1, G2 and H2: Stars may not touch, not even at a corner.\nThat is not possible, so H4 must stay empty.",
      set: [[31,2]] },
    // 8
    { hint: "Suppose C7 is a star.\nThen B6, C6, D6, D7, B8, C8 and D8 are empty cells, since stars may not touch, not even at a corner.\nThen E8 and F8 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at E7, F7, E8 and F8: Stars may not touch, not even at a corner.\nThat is not possible, so C7 must stay empty.",
      set: [[50,2]] },
    // 9
    { hint: "Suppose G4 is a star.\nThen F3, G3, F4, H3, F5, G5 and H5 are empty cells, since stars may not touch, not even at a corner.\nThen G1 and H1 are stars, since this region still needs stars, and only these cells are left.\nThen F1 and F2 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at G1, H1, G2 and H2: Stars may not touch, not even at a corner.\nThat is not possible, so G4 must stay empty.",
      set: [[30,2]] },
    // 10
    { hint: "Suppose F6 is a star.\nThen E5, F5, E6, G5, G6 and F7 are empty cells, since stars may not touch, not even at a corner.\nThen H5 and H6 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at G5, H5, G6 and H6: Stars may not touch, not even at a corner.\nThat is not possible, so F6 must stay empty.",
      set: [[45,2]] },
    // 11
    { hint: "Suppose G6 is a star.\nThen F5, G5, H5, H6, F7 and H7 are empty cells, since stars may not touch, not even at a corner.\nThen A7 and D7 are stars, since row 7 still needs stars, and only these cells are left.\nThen E5 and E6 are stars, since this region still needs stars, and only these cells are left.\nThen D4, E4, D5 and F4 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at D5, E5, D6 and E6: Stars may not touch, not even at a corner.\nThat is not possible, so G6 must stay empty.",
      set: [[46,2]] },
    // 12
    { hint: "Suppose F8 is a star.\nThen F7, E8 and G8 are empty cells, since stars may not touch, not even at a corner.\nThen H7 and H8 are stars, since this region still needs stars, and only these cells are left.\nThen H6 is an empty cell, since stars may not touch, not even at a corner.\nNow a rule is broken at G7, H7, G8 and H8: Stars may not touch, not even at a corner.\nThat is not possible, so F8 must stay empty.",
      set: [[61,2]] },
    // 13
    { hint: "Suppose G8 is a star.\nThen F7, H7 and H8 are empty cells, since stars may not touch, not even at a corner.\nThen A7 and D7 are stars, since row 7 still needs stars, and only these cells are left.\nNow a rule is broken at F6, G6, E7, F7, G7, H7, G8 and H8: This region already has 2 stars. No more stars go there.\nThat is not possible, so G8 must stay empty.",
      set: [[62,2]] },
    // 14
    { hint: "Suppose F7 is an empty cell.\nThen H7 and H8 are stars, since this region still needs stars, and only these cells are left.\nThen H6 is an empty cell, since stars may not touch, not even at a corner.\nNow a rule is broken at G7, H7, G8 and H8: Stars may not touch, not even at a corner.\nThat is not possible, so F7 must be a star.",
      set: [[53,1]] },
    // 15
    { hint: "Stars may not touch, not even at a corner.",
      set: [[44,2]] },
    // 16
    { hint: "Stars may not touch, not even at a corner.",
      set: [[60,2]] },
    // 17
    { hint: "Suppose D6 is an empty cell.\nThen D7 and D8 are stars, since this region still needs stars, and only these cells are left.\nThen C6 is an empty cell, since stars may not touch, not even at a corner.\nNow a rule is broken at C7, D7, C8 and D8: Stars may not touch, not even at a corner.\nThat is not possible, so D6 must be a star.",
      set: [[43,1]] },
    // 18
    { hint: "Stars may not touch, not even at a corner.",
      set: [[34,2],[35,2],[42,2]] },
    // 19
    { hint: "Stars may not touch, not even at a corner.",
      set: [[36,2]] },
    // 20
    { hint: "Stars may not touch, not even at a corner.",
      set: [[51,2]] },
    // 21
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[59,1]] },
    // 22
    { hint: "Column 4 already has 2 stars. No more stars go there.",
      set: [[3,2],[11,2],[19,2],[27,2]] },
    // 23
    { hint: "Stars may not touch, not even at a corner.",
      set: [[58,2]] },
    // 24
    { hint: "Suppose G5 is a star.\nThen F4, F5, H5 and H6 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at G4, H4, E5, F5, G5, H5, E6 and H6: This region already has 2 stars. No more stars go there.\nThat is not possible, so G5 must stay empty.",
      set: [[38,2]] },
    // 25
    { hint: "Column 7 still needs stars, and only these cells are left.",
      set: [[6,1],[22,1]] },
    // 26
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[7,2],[23,2]] },
    // 27
    { hint: "Stars may not touch, not even at a corner.",
      set: [[5,2],[13,2]] },
    // 28
    { hint: "Stars may not touch, not even at a corner.",
      set: [[21,2]] },
    // 29
    { hint: "Stars may not touch, not even at a corner.",
      set: [[29,2]] },
    // 30
    { hint: "Column 6 still needs stars, and only these cells are left.",
      set: [[37,1]] },
    // 31
    { hint: "Stars may not touch, not even at a corner.",
      set: [[28,2]] },
    // 32
    { hint: "Suppose E2 is a star.\nThen E1 and E3 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at E1, E2, E3, E4, E5, E6, E7 and E8: Column 5 already has 2 stars. No more stars go there.\nThat is not possible, so E2 must stay empty.",
      set: [[12,2]] },
    // 33
    { hint: "Row 2 still needs stars, and only these cells are left.",
      set: [[8,1],[10,1]] },
    // 34
    { hint: "Column 5 still needs stars, and only these cells are left.",
      set: [[4,1],[20,1]] },
    // 35
    { hint: "Row 1 already has 2 stars. No more stars go there.",
      set: [[0,2],[1,2],[2,2]] },
    // 36
    { hint: "Row 3 already has 2 stars. No more stars go there.",
      set: [[16,2],[17,2],[18,2]] },
    // 37
    { hint: "Column 3 still needs stars, and only these cells are left.",
      set: [[26,1]] },
    // 38
    { hint: "Stars may not touch, not even at a corner.",
      set: [[25,2]] },
    // 39
    { hint: "Row 4 still needs stars, and only these cells are left.",
      set: [[24,1]] },
    // 40
    { hint: "Column 1 already has 2 stars. No more stars go there.",
      set: [[32,2],[40,2],[48,2],[56,2]] },
    // 41
    { hint: "Row 7 still needs stars, and only these cells are left.",
      set: [[55,1]] },
    // 42
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[33,2]] },
    // 43
    { hint: "Column 2 still needs stars, and only these cells are left.",
      set: [[41,1],[57,1]] },
    // 44
    { hint: "Row 5 still needs stars, and only these cells are left.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

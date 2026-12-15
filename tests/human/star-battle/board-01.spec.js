// Star Battle, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjUsImsiOjEsImciOiI0NDQ0MjM0NDQ0MzQ0NDQzMDQxMTMwNDExIn19',
  steps: [
    // 1
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[4,1]] },
    // 2
    { hint: "Row 1 already has one star. No more stars go there.",
      set: [[0,2],[1,2],[2,2],[3,2]] },
    // 3
    { hint: "Column 5 already has one star. No more stars go there.",
      set: [[9,2],[14,2],[19,2],[24,2]] },
    // 4
    { hint: "Stars may not touch, not even at a corner.",
      set: [[8,2]] },
    // 5
    { hint: "Suppose B2 is a star.\nThen A2 and C2 are empty cells, since row 2 already has one star. No more stars go there.\nThen B3, B4 and B5 are empty cells, since column 2 already has one star. No more stars go there.\nNow a rule is broken at B4 and B5: This region already has one star. No more stars go there.\nThat is not possible, so B2 must stay empty.",
      set: [[6,2]] },
    // 6
    { hint: "Suppose B3 is a star.\nThen B4 and B5 are empty cells, since column 2 already has one star. No more stars go there.\nThen A3, C3 and D3 are empty cells, since row 3 already has one star. No more stars go there.\nNow a rule is broken at B4 and B5: This region already has one star. No more stars go there.\nThat is not possible, so B3 must stay empty.",
      set: [[11,2]] },
    // 7
    { hint: "Suppose D3 is a star.\nThen A3 and C3 are empty cells, since row 3 already has one star. No more stars go there.\nThen D4 and D5 are empty cells, since column 4 already has one star. No more stars go there.\nNow a rule is broken at D4, E4, D5 and E5: This region already has one star. No more stars go there.\nThat is not possible, so D3 must stay empty.",
      set: [[13,2]] },
    // 8
    { hint: "Suppose A4 is a star.\nThen A2, A3 and A5 are empty cells, since column 1 already has one star. No more stars go there.\nThen C2 is a star, since row 2 still needs stars, and only these cells are left.\nThen C3 is a star, since row 3 still needs stars, and only these cells are left.\nNow a rule is broken at C1, C2, C3, C4 and C5: Column 3 already has one star. No more stars go there.\nThat is not possible, so A4 must stay empty.",
      set: [[15,2]] },
    // 9
    { hint: "Suppose A5 is a star.\nThen A2 and A3 are empty cells, since column 1 already has one star. No more stars go there.\nThen C2 is a star, since row 2 still needs stars, and only these cells are left.\nThen C3 is a star, since row 3 still needs stars, and only these cells are left.\nNow a rule is broken at C1, C2, C3, C4 and C5: Column 3 already has one star. No more stars go there.\nThat is not possible, so A5 must stay empty.",
      set: [[20,2]] },
    // 10
    { hint: "Suppose C4 is a star.\nThen C2, C3 and C5 are empty cells, since column 3 already has one star. No more stars go there.\nThen B4 and D4 are empty cells, since row 4 already has one star. No more stars go there.\nThen D5 is a star, since column 4 still needs stars, and only these cells are left.\nThen B5 is an empty cell, since row 5 already has one star. No more stars go there.\nNow a rule is broken at B4 and B5: This region already has one star. No more stars go there.\nThat is not possible, so C4 must stay empty.",
      set: [[17,2]] },
    // 11
    { hint: "Suppose A2 is a star.\nThen A3 is an empty cell, since column 1 already has one star. No more stars go there.\nThen C2 is an empty cell, since row 2 already has one star. No more stars go there.\nThen C3 is a star, since row 3 still needs stars, and only these cells are left.\nThen C5 is an empty cell, since column 3 already has one star. No more stars go there.\nThen B4 and D4 are empty cells, since stars may not touch, not even at a corner.\nThen B5 is a star, since column 2 still needs stars, and only these cells are left.\nNow a rule is broken at A4, B4, C4, D4 and E4: Row 4 already has one star. No more stars go there.\nThat is not possible, so A2 must stay empty.",
      set: [[5,2]] },
    // 12
    { hint: "Column 1 still needs stars, and only these cells are left.",
      set: [[10,1]] },
    // 13
    { hint: "Row 2 still needs stars, and only these cells are left.",
      set: [[7,1]] },
    // 14
    { hint: "Row 3 already has one star. No more stars go there.",
      set: [[12,2]] },
    // 15
    { hint: "Column 3 already has one star. No more stars go there.",
      set: [[22,2]] },
    // 16
    { hint: "Stars may not touch, not even at a corner.",
      set: [[16,2]] },
    // 17
    { hint: "Column 2 still needs stars, and only these cells are left.",
      set: [[21,1]] },
    // 18
    { hint: "Row 4 still needs stars, and only these cells are left.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

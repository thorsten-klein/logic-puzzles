// Star Battle, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjcsImsiOjEsImciOiIxMTMzMzIyMTEzMzMzMzExMzMzMzMxMTExNTUzNjExMTU1NTYwMDAwNTUwMDAwMDU0In19',
  steps: [
    // 1
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[48,1]] },
    // 2
    { hint: "Row 7 already has one star. No more stars go there.",
      set: [[42,2],[43,2],[44,2],[45,2],[46,2],[47,2]] },
    // 3
    { hint: "Column 7 already has one star. No more stars go there.",
      set: [[6,2],[13,2],[20,2],[27,2],[34,2],[41,2]] },
    // 4
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[5,1]] },
    // 5
    { hint: "Row 1 already has one star. No more stars go there.",
      set: [[0,2],[1,2],[2,2],[3,2],[4,2]] },
    // 6
    { hint: "Column 6 already has one star. No more stars go there.",
      set: [[12,2],[19,2],[26,2],[33,2],[40,2]] },
    // 7
    { hint: "Stars may not touch, not even at a corner.",
      set: [[11,2]] },
    // 8
    { hint: "Suppose E6 is a star.\nThen E3, E4 and E5 are empty cells, since column 5 already has one star. No more stars go there.\nThen A6, B6, C6 and D6 are empty cells, since row 6 already has one star. No more stars go there.\nNow a rule is broken at E4, F4, E5, F5, G5, F6, G6 and F7: This region already has one star. No more stars go there.\nThat is not possible, so E6 must stay empty.",
      set: [[39,2]] },
    // 9
    { hint: "Suppose A6 is a star.\nThen A2, A3, A4 and A5 are empty cells, since column 1 already has one star. No more stars go there.\nThen B6, C6 and D6 are empty cells, since row 6 already has one star. No more stars go there.\nNow a rule is broken at B6, C6, D6, E6, A7, B7, C7, D7 and E7: This region already has one star. No more stars go there.\nThat is not possible, so A6 must stay empty.",
      set: [[35,2]] },
    // 10
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[28,1]] },
    // 11
    { hint: "Column 1 already has one star. No more stars go there.",
      set: [[7,2],[14,2],[21,2]] },
    // 12
    { hint: "Row 5 already has one star. No more stars go there.",
      set: [[29,2],[30,2],[31,2],[32,2]] },
    // 13
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[25,1]] },
    // 14
    { hint: "Row 4 already has one star. No more stars go there.",
      set: [[22,2],[23,2],[24,2]] },
    // 15
    { hint: "Column 5 already has one star. No more stars go there.",
      set: [[18,2]] },
    // 16
    { hint: "Stars may not touch, not even at a corner.",
      set: [[17,2]] },
    // 17
    { hint: "Stars may not touch, not even at a corner.",
      set: [[36,2]] },
    // 18
    { hint: "Suppose B2 is a star.\nThen C2 and D2 are empty cells, since row 2 already has one star. No more stars go there.\nThen B3 is an empty cell, since column 2 already has one star. No more stars go there.\nThen C3 is a star, since row 3 still needs stars, and only these cells are left.\nThen C6 is an empty cell, since column 3 already has one star. No more stars go there.\nThen D6 is a star, since column 4 still needs stars, and only these cells are left.\nNow a rule is broken at B2, C2, B3 and C3: Stars may not touch, not even at a corner.\nThat is not possible, so B2 must stay empty.",
      set: [[8,2]] },
    // 19
    { hint: "Column 2 still needs stars, and only these cells are left.",
      set: [[15,1]] },
    // 20
    { hint: "Row 3 already has one star. No more stars go there.",
      set: [[16,2]] },
    // 21
    { hint: "Stars may not touch, not even at a corner.",
      set: [[9,2]] },
    // 22
    { hint: "Row 2 still needs stars, and only these cells are left.",
      set: [[10,1]] },
    // 23
    { hint: "Column 3 still needs stars, and only these cells are left.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

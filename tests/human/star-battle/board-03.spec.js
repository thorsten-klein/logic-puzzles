// Star Battle, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjcsImsiOjEsImciOiIyMjIxMTExMjIyNTU1MTU1NTU1NTUwNTU1NTU2MDAwNTU1NjAwMDQ1NTUzMDA0NDQ1In19',
  steps: [
    // 1
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[42,1]] },
    // 2
    { hint: "Column 1 already has one star. No more stars go there.",
      set: [[0,2],[7,2],[14,2],[21,2],[28,2],[35,2]] },
    // 3
    { hint: "Row 7 already has one star. No more stars go there.",
      set: [[43,2],[44,2],[45,2],[46,2],[47,2],[48,2]] },
    // 4
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[38,1]] },
    // 5
    { hint: "Column 4 already has one star. No more stars go there.",
      set: [[3,2],[10,2],[17,2],[24,2],[31,2]] },
    // 6
    { hint: "Row 6 already has one star. No more stars go there.",
      set: [[36,2],[37,2],[39,2],[40,2],[41,2]] },
    // 7
    { hint: "Stars may not touch, not even at a corner.",
      set: [[30,2]] },
    // 8
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[29,1]] },
    // 9
    { hint: "Column 2 already has one star. No more stars go there.",
      set: [[1,2],[8,2],[15,2],[22,2]] },
    // 10
    { hint: "Row 5 already has one star. No more stars go there.",
      set: [[32,2],[33,2],[34,2]] },
    // 11
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[27,1]] },
    // 12
    { hint: "Row 4 already has one star. No more stars go there.",
      set: [[23,2],[25,2],[26,2]] },
    // 13
    { hint: "Column 7 already has one star. No more stars go there.",
      set: [[6,2],[13,2],[20,2]] },
    // 14
    { hint: "Stars may not touch, not even at a corner.",
      set: [[19,2]] },
    // 15
    { hint: "Suppose C1 is a star.\nThen E1 and F1 are empty cells, since row 1 already has one star. No more stars go there.\nNow a rule is broken at D1, E1, F1, G1 and G2: This region still needs stars, and only these cells are left. So C1 is an empty cell.",
      set: [[2,2]] },
    // 16
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[9,1]] },
    // 17
    { hint: "Row 2 already has one star. No more stars go there.",
      set: [[11,2],[12,2]] },
    // 18
    { hint: "Column 3 already has one star. No more stars go there.",
      set: [[16,2]] },
    // 19
    { hint: "Row 3 still needs stars, and only these cells are left.",
      set: [[18,1]] },
    // 20
    { hint: "Column 5 already has one star. No more stars go there.",
      set: [[4,2]] },
    // 21
    { hint: "Row 1 still needs stars, and only these cells are left.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

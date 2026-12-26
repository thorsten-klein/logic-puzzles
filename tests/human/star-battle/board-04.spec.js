// Star Battle, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjgsImsiOjIsImciOiIyMjMzMzM1NTIyMzM0NDU1MjIzMzM0NTUyMjMzMzQ0NTAwMDM2NjQ1MTExNjY2NjcxMTExNzc3NzExMTE3Nzc3In19',
  steps: [
    // 1
    { hint: "Suppose A4 is a star.\nThen B4, A5 and B5 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A5, B5 and C5: This region still needs stars, and only these cells are left. So A4 is an empty cell.",
      set: [[24,2]] },
    // 2
    { hint: "Suppose B4 is a star.\nThen A5 and B5 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A5, B5 and C5: This region still needs stars, and only these cells are left. So B4 is an empty cell.",
      set: [[25,2]] },
    // 3
    { hint: "Suppose C4 is a star.\nThen B5 and C5 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A5, B5 and C5: This region still needs stars, and only these cells are left. So C4 is an empty cell.",
      set: [[26,2]] },
    // 4
    { hint: "Suppose A5 is an empty cell.\nThen B5 and C5 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at B5 and C5: Stars may not touch, not even at a corner. So A5 is a star.",
      set: [[32,1]] },
    // 5
    { hint: "Stars may not touch, not even at a corner.",
      set: [[33,2]] },
    // 6
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[34,1]] },
    // 7
    { hint: "Row 5 already has 2 stars. No more stars go there.",
      set: [[35,2],[36,2],[37,2],[38,2],[39,2]] },
    // 8
    { hint: "Stars may not touch, not even at a corner.",
      set: [[27,2]] },
    // 9
    { hint: "Stars may not touch, not even at a corner.",
      set: [[40,2],[41,2]] },
    // 10
    { hint: "Stars may not touch, not even at a corner.",
      set: [[42,2]] },
    // 11
    { hint: "Stars may not touch, not even at a corner.",
      set: [[43,2]] },
    // 12
    { hint: "Suppose E6 is an empty cell.\nThen F6 and G6 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at F6 and G6: Stars may not touch, not even at a corner. So E6 is a star.",
      set: [[44,1]] },
    // 13
    { hint: "Stars may not touch, not even at a corner.",
      set: [[45,2]] },
    // 14
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[46,1]] },
    // 15
    { hint: "Row 6 already has 2 stars. No more stars go there.",
      set: [[47,2]] },
    // 16
    { hint: "Stars may not touch, not even at a corner.",
      set: [[51,2],[52,2]] },
    // 17
    { hint: "Stars may not touch, not even at a corner.",
      set: [[53,2]] },
    // 18
    { hint: "Stars may not touch, not even at a corner.",
      set: [[54,2]] },
    // 19
    { hint: "Stars may not touch, not even at a corner.",
      set: [[55,2]] },
    // 20
    { hint: "Suppose A7 is an empty cell.\nThen B7 and C7 are stars, since row 7 still needs stars, and only these cells are left.\nNow a rule is broken at B7 and C7: Stars may not touch, not even at a corner. So A7 is a star.",
      set: [[48,1]] },
    // 21
    { hint: "Column 1 already has 2 stars. No more stars go there.",
      set: [[0,2],[8,2],[16,2],[56,2]] },
    // 22
    { hint: "Stars may not touch, not even at a corner.",
      set: [[49,2]] },
    // 23
    { hint: "Row 7 still needs stars, and only these cells are left.",
      set: [[50,1]] },
    // 24
    { hint: "Column 3 already has 2 stars. No more stars go there.",
      set: [[2,2],[10,2],[18,2],[58,2]] },
    // 25
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[57,2],[59,2]] },
    // 26
    { hint: "Suppose B1 is an empty cell.\nThen B2 and B3 are stars, since column 2 still needs stars, and only these cells are left.\nNow a rule is broken at B2 and B3: Stars may not touch, not even at a corner. So B1 is a star.",
      set: [[1,1]] },
    // 27
    { hint: "Stars may not touch, not even at a corner.",
      set: [[9,2]] },
    // 28
    { hint: "Column 2 still needs stars, and only these cells are left.",
      set: [[17,1]] },
    // 29
    { hint: "Suppose D1 is an empty cell.\nThen D2 and D3 are stars, since column 4 still needs stars, and only these cells are left.\nNow a rule is broken at D2 and D3: Stars may not touch, not even at a corner. So D1 is a star.",
      set: [[3,1]] },
    // 30
    { hint: "Row 1 already has 2 stars. No more stars go there.",
      set: [[4,2],[5,2],[6,2],[7,2]] },
    // 31
    { hint: "Stars may not touch, not even at a corner.",
      set: [[11,2]] },
    // 32
    { hint: "Column 4 still needs stars, and only these cells are left.",
      set: [[19,1]] },
    // 33
    { hint: "Row 3 already has 2 stars. No more stars go there.",
      set: [[20,2],[21,2],[22,2],[23,2]] },
    // 34
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[28,2]] },
    // 35
    { hint: "Stars may not touch, not even at a corner.",
      set: [[12,2]] },
    // 36
    { hint: "Column 5 still needs stars, and only these cells are left.",
      set: [[60,1]] },
    // 37
    { hint: "Stars may not touch, not even at a corner.",
      set: [[61,2]] },
    // 38
    { hint: "Column 6 still needs stars, and only these cells are left.",
      set: [[13,1],[29,1]] },
    // 39
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[30,2]] },
    // 40
    { hint: "Row 4 still needs stars, and only these cells are left.",
      set: [[31,1]] },
    // 41
    { hint: "Stars may not touch, not even at a corner.",
      set: [[14,2]] },
    // 42
    { hint: "Row 2 still needs stars, and only these cells are left.",
      set: [[15,1]] },
    // 43
    { hint: "Column 7 still needs stars, and only these cells are left.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

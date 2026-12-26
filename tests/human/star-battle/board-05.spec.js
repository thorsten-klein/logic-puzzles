// Star Battle, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjksImsiOjIsImciOiIwMDAwNDQ1NTUwMDAwMDQ0NDQwMDAwMDQ0NDQxMTEzMzQ0NDYyMjMzMzM0NjYyMjIzMzM2Njc4ODgzMzM2Njc4ODg4MzM2Nzc4ODg4Nzc3NzcifX0',
  steps: [
    // 1
    { hint: "Suppose G1 is an empty cell.\nThen H1 and I1 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at H1 and I1: Stars may not touch, not even at a corner. So G1 is a star.",
      set: [[6,1]] },
    // 2
    { hint: "Stars may not touch, not even at a corner.",
      set: [[5,2],[14,2],[15,2]] },
    // 3
    { hint: "Stars may not touch, not even at a corner.",
      set: [[7,2],[16,2]] },
    // 4
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[8,1]] },
    // 5
    { hint: "Row 1 already has 2 stars. No more stars go there.",
      set: [[0,2],[1,2],[2,2],[3,2],[4,2]] },
    // 6
    { hint: "Stars may not touch, not even at a corner.",
      set: [[17,2]] },
    // 7
    { hint: "Suppose A3 is a star.\nThen B3, A4 and B4 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A4, B4 and C4: This region still needs stars, and only these cells are left. So A3 is an empty cell.",
      set: [[18,2]] },
    // 8
    { hint: "Suppose B3 is a star.\nThen A4 and B4 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A4, B4 and C4: This region still needs stars, and only these cells are left. So B3 is an empty cell.",
      set: [[19,2]] },
    // 9
    { hint: "Suppose C3 is a star.\nThen B4 and C4 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A4, B4 and C4: This region still needs stars, and only these cells are left. So C3 is an empty cell.",
      set: [[20,2]] },
    // 10
    { hint: "Suppose A4 is an empty cell.\nThen B4 and C4 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at B4 and C4: Stars may not touch, not even at a corner. So A4 is a star.",
      set: [[27,1]] },
    // 11
    { hint: "Stars may not touch, not even at a corner.",
      set: [[28,2]] },
    // 12
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[29,1]] },
    // 13
    { hint: "Row 4 already has 2 stars. No more stars go there.",
      set: [[30,2],[31,2],[32,2],[33,2],[34,2],[35,2]] },
    // 14
    { hint: "Stars may not touch, not even at a corner.",
      set: [[21,2]] },
    // 15
    { hint: "Stars may not touch, not even at a corner.",
      set: [[36,2],[37,2]] },
    // 16
    { hint: "Stars may not touch, not even at a corner.",
      set: [[38,2]] },
    // 17
    { hint: "Stars may not touch, not even at a corner.",
      set: [[39,2]] },
    // 18
    { hint: "Suppose A6 is an empty cell.\nThen B6 and C6 are stars, since this region still needs stars, and only these cells are left.\nNow a rule is broken at B6 and C6: Stars may not touch, not even at a corner. So A6 is a star.",
      set: [[45,1]] },
    // 19
    { hint: "Column 1 already has 2 stars. No more stars go there.",
      set: [[9,2],[54,2],[63,2],[72,2]] },
    // 20
    { hint: "Stars may not touch, not even at a corner.",
      set: [[46,2]] },
    // 21
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[47,1]] },
    // 22
    { hint: "Column 3 already has 2 stars. No more stars go there.",
      set: [[11,2],[56,2],[65,2],[74,2]] },
    // 23
    { hint: "Row 6 already has 2 stars. No more stars go there.",
      set: [[48,2],[49,2],[50,2],[51,2],[52,2],[53,2]] },
    // 24
    { hint: "Stars may not touch, not even at a corner.",
      set: [[55,2]] },
    // 25
    { hint: "Stars may not touch, not even at a corner.",
      set: [[57,2]] },
    // 26
    { hint: "Suppose B2 is an empty cell.\nThen D2 and E2 are stars, since row 2 still needs stars, and only these cells are left.\nNow a rule is broken at D2 and E2: Stars may not touch, not even at a corner. So B2 is a star.",
      set: [[10,1]] },
    // 27
    { hint: "Suppose D2 is an empty cell.\nThen D8 and D9 are stars, since column 4 still needs stars, and only these cells are left.\nNow a rule is broken at D8 and D9: Stars may not touch, not even at a corner. So D2 is a star.",
      set: [[12,1]] },
    // 28
    { hint: "Row 2 already has 2 stars. No more stars go there.",
      set: [[13,2]] },
    // 29
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[22,2]] },
    // 30
    { hint: "Suppose E8 is a star.\nThen D8, D9 and E9 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8 and D9: Column 4 still needs stars, and only these cells are left. So E8 is an empty cell.",
      set: [[67,2]] },
    // 31
    { hint: "Suppose E9 is a star.\nThen D8 and D9 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at D1, D2, D3, D4, D5, D6, D7, D8 and D9: Column 4 still needs stars, and only these cells are left. So E9 is an empty cell.",
      set: [[76,2]] },
    // 32
    { hint: "Column 5 still needs stars, and only these cells are left.",
      set: [[40,1],[58,1]] },
    // 33
    { hint: "This region already has 2 stars. No more stars go there.",
      set: [[41,2],[59,2],[68,2]] },
    // 34
    { hint: "Column 6 still needs stars, and only these cells are left.",
      set: [[23,1],[77,1]] },
    // 35
    { hint: "Stars may not touch, not even at a corner.",
      set: [[24,2]] },
    // 36
    { hint: "Stars may not touch, not even at a corner.",
      set: [[66,2]] },
    // 37
    { hint: "Column 4 still needs stars, and only these cells are left.",
      set: [[75,1]] },
    // 38
    { hint: "Row 9 already has 2 stars. No more stars go there.",
      set: [[73,2],[78,2],[79,2],[80,2]] },
    // 39
    { hint: "Column 2 still needs stars, and only these cells are left.",
      set: [[64,1]] },
    // 40
    { hint: "Stars may not touch, not even at a corner.",
      set: [[69,2]] },
    // 41
    { hint: "Suppose G5 is a star.\nThen H3 and I3 are empty cells, since this region already has 2 stars. No more stars go there.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3, H3 and I3: Row 3 still needs stars, and only these cells are left. So G5 is an empty cell.",
      set: [[42,2]] },
    // 42
    { hint: "Column 7 still needs stars, and only these cells are left.",
      set: [[60,1]] },
    // 43
    { hint: "Row 7 already has 2 stars. No more stars go there.",
      set: [[61,2],[62,2]] },
    // 44
    { hint: "Stars may not touch, not even at a corner.",
      set: [[70,2]] },
    // 45
    { hint: "Row 8 still needs stars, and only these cells are left.",
      set: [[71,1]] },
    // 46
    { hint: "Column 8 still needs stars, and only these cells are left.",
      set: [[25,1],[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

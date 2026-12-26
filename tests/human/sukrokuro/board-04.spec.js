// Sukrokuro, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 4, {
  size: 7,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo3LCJnIjoiLiMuLi4uLi42Iy4uMy4uLi4jNS4uLi4uLi4uIyMuLi4uLi4uLi4uIy4uLi4uLi4jLiIsImRvdHMiOiIwMDExMDAwMjAwMTEwMDEwMjAxMjAwMTEwMDIwMDAwMDEwMDAwMjIwMDAwMDAwMDAwIiwic3VtcyI6IiJ9fQ',
  steps: [
    // 1
    { hint: "The dot between E2 and F2 can not follow the rules with 1 at E2.\nThe gap between E2 and E3 (no dot) can not follow the rules with 4 at E2. So E2 is 2.",
      set: [[11,2]] },
    // 2
    { hint: "The dot between D2 and E2 can not follow the rules with 4 or 5 at D2. So D2 is 1.",
      set: [[10,1]] },
    // 3
    { hint: "The gap between A2 and B2 (no dot) can not follow the rules with 5 at A2. So A2 is 4.",
      set: [[7,4]] },
    // 4
    { hint: "The row and the column of G2 already hold all other numbers. So G2 is 5.",
      set: [[13,5]] },
    // 5
    { hint: "The dot between A2 and A3 can not follow the rules with 1, 2 or 6 at A3. So A3 is 3.",
      set: [[14,3]] },
    // 6
    { hint: "The gap between F2 and F3 (no dot) can not follow the rules with 2 or 4 at F3.\nThe dot between E3 and F3 can not follow the rules with 1 at F3. So F3 is 6.",
      set: [[19,6]] },
    // 7
    { hint: "The dot between F3 and F4 can not follow the rules with 1, 2 or 4 at F4. So F4 is 5.",
      set: [[26,5]] },
    // 8
    { hint: "The gap between F1 and F2 (no dot) can not follow the rules with 2 or 4 at F1. So F1 is 1.",
      set: [[5,1]] },
    // 9
    { hint: "The dot between F4 and F5 can not follow the rules with 2 at F5. So F5 is 4.",
      set: [[33,4]] },
    // 10
    { hint: "The row and the column of F6 already hold all other numbers. So F6 is 2.",
      set: [[40,2]] },
    // 11
    { hint: "The dot between E5 and F5 can not follow the rules with 1 or 6 at E5. So E5 is 3.",
      set: [[32,3]] },
    // 12
    { hint: "The gap between E3 and E4 (no dot) can not follow the rules with 4 or 6 at E4. So E4 is 1.",
      set: [[25,1]] },
    // 13
    { hint: "The gap between A3 and A4 (no dot) can not follow the rules with 2 at A4. So A4 is 6.",
      set: [[21,6]] },
    // 14
    { hint: "The gap between A1 and A2 (no dot) can not follow the rules with 5 at A1. So A1 is 2.",
      set: [[0,2]] },
    // 15
    { hint: "The gap between G1 and G2 (no dot) can not follow the rules with 4 or 6 at G1. So G1 is 3.",
      set: [[6,3]] },
    // 16
    { hint: "The dot between D1 and E1 can not follow the rules with 4 or 6 at D1. So D1 is 5.",
      set: [[3,5]] },
    // 17
    { hint: "The gap between D5 and E5 (no dot) can not follow the rules with 2 at D5. So D5 is 6.",
      set: [[31,6]] },
    // 18
    { hint: "The gap between C5 and D5 (no dot) can not follow the rules with 5 at C5.\nRow 5 can not follow the rules with 1 or 2 at B5. So B5 is 5.",
      set: [[29,5]] },
    // 19
    { hint: "The gap between D4 and E4 (no dot) can not follow the rules with 2 at D4.\nColumn D can not follow the rules with 3 or 4 at D7. So D7 is 2.",
      set: [[45,2]] },
    // 20
    { hint: "The dot between D6 and D7 can not follow the rules with 4 at D6. So D6 is 3.",
      set: [[38,3]] },
    // 21
    { hint: "The row and the column of D4 already hold all other numbers. So D4 is 4.",
      set: [[24,4]] },
    // 22
    { hint: "The dot between C4 and D4 can not follow the rules with 2 at C4. So C4 is 3.",
      set: [[23,3]] },
    // 23
    { hint: "The row and the column of B4 already hold all other numbers. So B4 is 2.",
      set: [[22,2]] },
    // 24
    { hint: "The dot between A3 and B3 can not follow the rules with 1 at B3. So B3 is 4.",
      set: [[15,4]] },
    // 25
    { hint: "The row and the column of B6 already hold all other numbers. So B6 is 1.",
      set: [[36,1]] },
    // 26
    { hint: "The row and the column of A6 already hold all other numbers. So A6 is 5.",
      set: [[35,5]] },
    // 27
    { hint: "The row and the column of A7 already hold all other numbers. So A7 is 1.",
      set: [[42,1]] },
    // 28
    { hint: "The row and the column of B7 already hold all other numbers. So B7 is 3.",
      set: [[43,3]] },
    // 29
    { hint: "The dot between C3 and C4 can not follow the rules with 1 at C3. So C3 is 2.",
      set: [[16,2]] },
    // 30
    { hint: "The row and the column of G3 already hold all other numbers. So G3 is 1.",
      set: [[20,1]] },
    // 31
    { hint: "The row and the column of C5 already hold all other numbers. So C5 is 1.",
      set: [[30,1]] },
    // 32
    { hint: "The row and the column of G5 already hold all other numbers. So G5 is 2.",
      set: [[34,2]] },
    // 33
    { hint: "The gap between C6 and D6 (no dot) can not follow the rules with 4 at C6. So C6 is 6.",
      set: [[37,6]] },
    // 34
    { hint: "The row and the column of C1 already hold all other numbers. So C1 is 4.",
      set: [[2,4]] },
    // 35
    { hint: "The row and the column of E1 already hold all other numbers. So E1 is 6.",
      set: [[4,6]] },
    // 36
    { hint: "The row and the column of G6 already hold all other numbers. So G6 is 4.",
      set: [[41,4]] },
    // 37
    { hint: "The row and the column of C7 already hold all other numbers. So C7 is 5.",
      set: [[44,5]] },
    // 38
    { hint: "The row and the column of E7 already hold all other numbers. So E7 is 4.",
      set: [[46,4]] },
    // 39
    { hint: "The row and the column of G7 already hold all other numbers. So G7 is 6.",
      set: [[48,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

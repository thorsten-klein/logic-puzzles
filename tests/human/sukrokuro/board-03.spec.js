// Sukrokuro, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 3, {
  size: 7,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo3LCJnIjoiLi4uLiMuLi4jLi4uLi4uLi4jLi4uIy4uLi4uLi40Iy4uNi4uLi4uLi4jMS4uLi4jLiIsImRvdHMiOiIzMDAyMDIwMDAwMDIwMDAwMDAwMjAwMDAxMjEwMDAwMjAyMDAxMDEyMDAwMDEwMDAwIiwic3VtcyI6IiJ9fQ',
  steps: [
    // 1
    { hint: "The gap between A5 and B5 (no dot) can not follow the rules with 3 or 5 at A5. So A5 is 2.",
      set: [[28,2]] },
    // 2
    { hint: "The dot between F5 and F6 can not follow the rules with 1, 2, 3 or 4 at F6. So F6 is 5.",
      set: [[40,5]] },
    // 3
    { hint: "The gap between E5 and F5 (no dot) can not follow the rules with 5 at E5.\nThe gap between F5 and G5 (no dot) can not follow the rules with 5 at G5.\nRow 5 can not follow the rules with 1 or 3 at D5. So D5 is 5.",
      set: [[31,5]] },
    // 4
    { hint: "The dot between D5 and D6 can not follow the rules with 1, 2 or 3 at D6.\nThe dot between D6 and E6 can not follow the rules with 6 at D6. So D6 is 4.",
      set: [[38,4]] },
    // 5
    { hint: "The gap between A5 and A6 (no dot) can not follow the rules with 3 at A6. So A6 is 6.",
      set: [[35,6]] },
    // 6
    { hint: "The dot between D6 and E6 can not follow the rules with 1 or 2 at E6. So E6 is 3.",
      set: [[39,3]] },
    // 7
    { hint: "The row and the column of E5 already hold all other numbers. So E5 is 1.",
      set: [[32,1]] },
    // 8
    { hint: "The row and the column of G5 already hold all other numbers. So G5 is 3.",
      set: [[34,3]] },
    // 9
    { hint: "The dot between E4 and E5 can not follow the rules with 4, 5 or 6 at E4. So E4 is 2.",
      set: [[25,2]] },
    // 10
    { hint: "The gap between E4 and F4 (no dot) can not follow the rules with 1 or 3 at F4. So F4 is 4.",
      set: [[26,4]] },
    // 11
    { hint: "The dot between F3 and F4 can not follow the rules with 1 or 2 at F3. So F3 is 3.",
      set: [[19,3]] },
    // 12
    { hint: "The gap between F2 and F3 (no dot) can not follow the rules with 2 at F2. So F2 is 1.",
      set: [[12,1]] },
    // 13
    { hint: "The row and the column of F1 already hold all other numbers. So F1 is 2.",
      set: [[5,2]] },
    // 14
    { hint: "The dot between D1 and D2 can not follow the rules with 3 or 6 at D2. So D2 is 2.",
      set: [[10,2]] },
    // 15
    { hint: "The dot between F4 and G4 can not follow the rules with 1 or 6 at G4. So G4 is 5.",
      set: [[27,5]] },
    // 16
    { hint: "The gap between D6 and D7 (no dot) can not follow the rules with 3 at D7. So D7 is 6.",
      set: [[45,6]] },
    // 17
    { hint: "The dot between C7 and D7 can not follow the rules with 2, 3 or 4 at C7. So C7 is 5.",
      set: [[44,5]] },
    // 18
    { hint: "The row and the column of E7 already hold all other numbers. So E7 is 4.",
      set: [[46,4]] },
    // 19
    { hint: "The row and the column of G7 already hold all other numbers. So G7 is 2.",
      set: [[48,2]] },
    // 20
    { hint: "The row and the column of B7 already hold all other numbers. So B7 is 3.",
      set: [[43,3]] },
    // 21
    { hint: "The gap between G3 and G4 (no dot) can not follow the rules with 4 or 6 at G3. So G3 is 1.",
      set: [[20,1]] },
    // 22
    { hint: "The gap between B6 and B7 (no dot) can not follow the rules with 2 at B6. So B6 is 1.",
      set: [[36,1]] },
    // 23
    { hint: "The row and the column of B4 already hold all other numbers. So B4 is 6.",
      set: [[22,6]] },
    // 24
    { hint: "The row and the column of B1 already hold all other numbers. So B1 is 5.",
      set: [[1,5]] },
    // 25
    { hint: "The row and the column of B3 already hold all other numbers. So B3 is 2.",
      set: [[15,2]] },
    // 26
    { hint: "The row and the column of C6 already hold all other numbers. So C6 is 2.",
      set: [[37,2]] },
    // 27
    { hint: "The dot between A1 and B1 can not follow the rules with 3 at A1. So A1 is 4.",
      set: [[0,4]] },
    // 28
    { hint: "The row and the column of G1 already hold all other numbers. So G1 is 6.",
      set: [[6,6]] },
    // 29
    { hint: "The row and the column of G2 already hold all other numbers. So G2 is 4.",
      set: [[13,4]] },
    // 30
    { hint: "The row and the column of A3 already hold all other numbers. So A3 is 5.",
      set: [[14,5]] },
    // 31
    { hint: "The row and the column of A2 already hold all other numbers. So A2 is 3.",
      set: [[7,3]] },
    // 32
    { hint: "The row and the column of C2 already hold all other numbers. So C2 is 6.",
      set: [[9,6]] },
    // 33
    { hint: "The row and the column of E2 already hold all other numbers. So E2 is 5.",
      set: [[11,5]] },
    // 34
    { hint: "The row and the column of C3 already hold all other numbers. So C3 is 4.",
      set: [[16,4]] },
    // 35
    { hint: "The row and the column of E3 already hold all other numbers. So E3 is 6.",
      set: [[18,6]] },
    // 36
    { hint: "The gap between C3 and C4 (no dot) can not follow the rules with 3 at C4. So C4 is 1.",
      set: [[23,1]] },
    // 37
    { hint: "The row and the column of C1 already hold all other numbers. So C1 is 3.",
      set: [[2,3]] },
    // 38
    { hint: "The row and the column of D1 already hold all other numbers. So D1 is 1.",
      set: [[3,1]] },
    // 39
    { hint: "The row and the column of D4 already hold all other numbers. So D4 is 3.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

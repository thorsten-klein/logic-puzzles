// Sukrokuro, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 5, {
  size: 8,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo4LCJnIjoiLjYuNyMuLi4uLi4uLiMuLiMuLi4uLi42Li40Iy4uLi4uIy4uLi4uLi4uLi4uNCMuLi4uLi4uLiMyLiMuLi4uNyIsImRvdHMiOiIxMDAwMDEwMDEyMTAwMDAwMDAxMDIwMjAwMDAwMDAwMDAwMDEyMDAwMjIxMDEyMDAwMTAwMDAwMDAwMDAxMDEwIiwic3VtcyI6IjI2OjkifX0',
  steps: [
    // 1
    { hint: "The dot between A1 and B1 can not follow the rules with 1, 3 or 4 at A1. So A1 is 5.",
      set: [[0,5]] },
    // 2
    { hint: "The dot between G8 and H8 can not follow the rules with 1, 3, 4 or 5 at G8. So G8 is 6.",
      set: [[62,6]] },
    // 3
    { hint: "The dot between E8 and F8 can not follow the rules with 1, 3 or 5 at E8. So E8 is 4.",
      set: [[60,4]] },
    // 4
    { hint: "The gap between A8 and B8 (no dot) can not follow the rules with 1 or 3 at B8. So B8 is 5.",
      set: [[57,5]] },
    // 5
    { hint: "The gap between D8 and E8 (no dot) can not follow the rules with 3 at D8. So D8 is 1.",
      set: [[59,1]] },
    // 6
    { hint: "The row and the column of F8 already hold all other numbers. So F8 is 3.",
      set: [[61,3]] },
    // 7
    { hint: "The dot between F6 and F7 can not follow the rules with 1, 2, 6 or 7 at F7. So F7 is 5.",
      set: [[53,5]] },
    // 8
    { hint: "The dot between F1 and G1 can not follow the rules with 4 at G1.\nRow 1 can not follow the rules with 1, 2 or 3 at H1. So H1 is 4.",
      set: [[7,4]] },
    // 9
    { hint: "The gap between H1 and H2 (no dot) can not follow the rules with 3 or 5 at H2.\nThe sum 9 right of F2 can not follow the rules with 1 at H2. So H2 is 2.",
      set: [[15,2]] },
    // 10
    { hint: "The sum 9 right of F2 can not follow the rules with 1, 3, 4 or 5 at G2. So G2 is 7.",
      set: [[14,7]] },
    // 11
    { hint: "The gap between A1 and A2 (no dot) can not follow the rules with 4 or 6 at A2.\nThe dot between A2 and B2 can not follow the rules with 1 at A2. So A2 is 3.",
      set: [[8,3]] },
    // 12
    { hint: "The dot between A2 and B2 can not follow the rules with 1 at B2. So B2 is 4.",
      set: [[9,4]] },
    // 13
    { hint: "The gap between D1 and D2 (no dot) can not follow the rules with 6 at D2. So D2 is 5.",
      set: [[11,5]] },
    // 14
    { hint: "The dot between C2 and D2 can not follow the rules with 1 at C2. So C2 is 6.",
      set: [[10,6]] },
    // 15
    { hint: "The row and the column of E2 already hold all other numbers. So E2 is 1.",
      set: [[12,1]] },
    // 16
    { hint: "The dot between B2 and B3 can not follow the rules with 1, 2 or 7 at B3. So B3 is 3.",
      set: [[17,3]] },
    // 17
    { hint: "The gap between D2 and D3 (no dot) can not follow the rules with 4 at D3. So D3 is 2.",
      set: [[19,2]] },
    // 18
    { hint: "The gap between C2 and C3 (no dot) can not follow the rules with 5 or 7 at C3. So C3 is 1.",
      set: [[18,1]] },
    // 19
    { hint: "The row and the column of F3 already hold all other numbers. So F3 is 7.",
      set: [[21,7]] },
    // 20
    { hint: "The row and the column of E3 already hold all other numbers. So E3 is 5.",
      set: [[20,5]] },
    // 21
    { hint: "The row and the column of G3 already hold all other numbers. So G3 is 4.",
      set: [[22,4]] },
    // 22
    { hint: "The dot between E3 and E4 can not follow the rules with 2, 3 or 7 at E4. So E4 is 6.",
      set: [[28,6]] },
    // 23
    { hint: "Column F can not follow the rules with 1 or 2 at F5. So F5 is 6.",
      set: [[37,6]] },
    // 24
    { hint: "The dot between E6 and F6 can not follow the rules with 2 or 7 at E6. So E6 is 3.",
      set: [[44,3]] },
    // 25
    { hint: "The row and the column of D6 already hold all other numbers. So D6 is 6.",
      set: [[43,6]] },
    // 26
    { hint: "Column A can not follow the rules with 1 or 7 at A5. So A5 is 4.",
      set: [[32,4]] },
    // 27
    { hint: "The row and the column of D5 already hold all other numbers. So D5 is 3.",
      set: [[35,3]] },
    // 28
    { hint: "The row and the column of D7 already hold all other numbers. So D7 is 4.",
      set: [[51,4]] },
    // 29
    { hint: "Column H can not follow the rules with 1 or 5 at H4. So H4 is 3.",
      set: [[31,3]] },
    // 30
    { hint: "Row 4 can not follow the rules with 1 or 2 at G4. So G4 is 5.",
      set: [[30,5]] },
    // 31
    { hint: "The gap between E4 and E5 (no dot) can not follow the rules with 7 at E5. So E5 is 2.",
      set: [[36,2]] },
    // 32
    { hint: "The row and the column of G5 already hold all other numbers. So G5 is 1.",
      set: [[38,1]] },
    // 33
    { hint: "The row and the column of H5 already hold all other numbers. So H5 is 5.",
      set: [[39,5]] },
    // 34
    { hint: "The row and the column of C5 already hold all other numbers. So C5 is 7.",
      set: [[34,7]] },
    // 35
    { hint: "The row and the column of H6 already hold all other numbers. So H6 is 1.",
      set: [[47,1]] },
    // 36
    { hint: "The row and the column of A6 already hold all other numbers. So A6 is 7.",
      set: [[40,7]] },
    // 37
    { hint: "The row and the column of A4 already hold all other numbers. So A4 is 1.",
      set: [[24,1]] },
    // 38
    { hint: "The row and the column of F4 already hold all other numbers. So F4 is 2.",
      set: [[29,2]] },
    // 39
    { hint: "The row and the column of F1 already hold all other numbers. So F1 is 1.",
      set: [[5,1]] },
    // 40
    { hint: "The row and the column of B4 already hold all other numbers. So B4 is 7.",
      set: [[25,7]] },
    // 41
    { hint: "The row and the column of B6 already hold all other numbers. So B6 is 2.",
      set: [[41,2]] },
    // 42
    { hint: "The row and the column of C6 already hold all other numbers. So C6 is 5.",
      set: [[42,5]] },
    // 43
    { hint: "The row and the column of A7 already hold all other numbers. So A7 is 6.",
      set: [[48,6]] },
    // 44
    { hint: "The row and the column of B7 already hold all other numbers. So B7 is 1.",
      set: [[49,1]] },
    // 45
    { hint: "The row and the column of E7 already hold all other numbers. So E7 is 7.",
      set: [[52,7]] },
    // 46
    { hint: "The dot between F1 and G1 can not follow the rules with 3 at G1. So G1 is 2.",
      set: [[6,2]] },
    // 47
    { hint: "The row and the column of C1 already hold all other numbers. So C1 is 3.",
      set: [[2,3]] },
    // 48
    { hint: "The row and the column of C7 already hold all other numbers. So C7 is 2.",
      set: [[50,2]] },
    // 49
    { hint: "The row and the column of G7 already hold all other numbers. So G7 is 3.",
      set: [[54,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Sukrokuro, board 09 (size 8, Special rule: sums run diagonally), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 9, {
  size: 8,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo4LCJnIjoiLiMuLi4uLi4uLi41Iy4uLi4uIy4uLi4uLi4uLi4jLi4jLi4uLi4uLi4uLiMuLi4uLjcuLi4uIy4uLi4uLi4uIyIsImRvdHMiOiIyMDIyMTEwMDEwMDAwMzAwMDAwMjAwMzAwMDAwMjAwMDAyMzAxMDIyMDAyMDEyMDAyMTAwMzIwMDEwMDAxMDAwIiwic3VtcyI6IjU6MjAsNTA6MTcsNzI6OCwxMTY6NCwxMjk6MTUsMTc0OjExLDIxOToxMCIsImQiOjF9fQ',
  steps: [
    // 1
    { hint: "The sum 8 diagonally up and right of C3 can not follow the rules with 1, 2, 4, 5, 6 or 7 at E1. So E1 is 3.",
      set: [[4,3]] },
    // 2
    { hint: "The dot between B7 and C7 can not follow the rules with 1, 2, 3, 4 or 5 at C7. So C7 is 6.",
      set: [[50,6]] },
    // 3
    { hint: "The sum 11 diagonally down and left of D6 can not follow the rules with 1, 2, 3, 4 or 6 at B8. So B8 is 5.",
      set: [[57,5]] },
    // 4
    { hint: "The dot between D1 and D2 can not follow the rules with 1, 2 or 7 at D1.\nThe gap between D1 and E1 (no dot) can not follow the rules with 4 at D1. So D1 is 6.",
      set: [[3,6]] },
    // 5
    { hint: "The sum 15 diagonally down and right of A5 can not follow the rules with 1, 3 or 4 at B6.\nThe dot between B5 and B6 can not follow the rules with 6 at B6. So B6 is 2.",
      set: [[41,2]] },
    // 6
    { hint: "The sum 15 diagonally down and right of A5 can not follow the rules with 1, 2, 3 or 4 at D8. So D8 is 7.",
      set: [[59,7]] },
    // 7
    { hint: "The dot between C6 and C7 can not follow the rules with 1, 3 or 4 at C6.\nThe dot between C5 and C6 can not follow the rules with 7 at C6. So C6 is 5.",
      set: [[42,5]] },
    // 8
    { hint: "The dot between C5 and C6 can not follow the rules with 1, 2, 3 or 7 at C5. So C5 is 4.",
      set: [[34,4]] },
    // 9
    { hint: "The dot between C5 and D5 can not follow the rules with 1 or 2 at D5. So D5 is 3.",
      set: [[35,3]] },
    // 10
    { hint: "The gap between D4 and D5 (no dot) can not follow the rules with 2 or 4 at D4. So D4 is 1.",
      set: [[27,1]] },
    // 11
    { hint: "The gap between D2 and D3 (no dot) can not follow the rules with 4 at D3. So D3 is 2.",
      set: [[19,2]] },
    // 12
    { hint: "The row and the column of D7 already hold all other numbers. So D7 is 4.",
      set: [[51,4]] },
    // 13
    { hint: "The dot between B5 and B6 can not follow the rules with 6 at B5. So B5 is 1.",
      set: [[33,1]] },
    // 14
    { hint: "The sum 17 diagonally down and left of E2 can not follow the rules with 2 or 3 at C4. So C4 is 7.",
      set: [[26,7]] },
    // 15
    { hint: "The sum 17 diagonally down and left of E2 can not follow the rules with 1, 3, 4 or 6 at A6. So A6 is 7.",
      set: [[40,7]] },
    // 16
    { hint: "The dot between E6 and F6 can not follow the rules with 1 or 6 at E6. So E6 is 4.",
      set: [[44,4]] },
    // 17
    { hint: "The sum 10 diagonally up and left of G7 can not follow the rules with 2, 5 or 7 at E5. So E5 is 6.",
      set: [[36,6]] },
    // 18
    { hint: "Column E can not follow the rules with 1 or 5 at E3. So E3 is 7.",
      set: [[20,7]] },
    // 19
    { hint: "The gap between D4 and E4 (no dot) can not follow the rules with 2 at E4. So E4 is 5.",
      set: [[28,5]] },
    // 20
    { hint: "The dot between E6 and F6 can not follow the rules with 1 or 6 at F6. So F6 is 3.",
      set: [[45,3]] },
    // 21
    { hint: "The dot between F6 and F7 can not follow the rules with 1 or 5 at F7. So F7 is 2.",
      set: [[53,2]] },
    // 22
    { hint: "The row and the column of E7 already hold all other numbers. So E7 is 1.",
      set: [[52,1]] },
    // 23
    { hint: "The row and the column of E8 already hold all other numbers. So E8 is 2.",
      set: [[60,2]] },
    // 24
    { hint: "The dot between E1 and F1 can not follow the rules with 1, 5 or 7 at F1. So F1 is 4.",
      set: [[5,4]] },
    // 25
    { hint: "The dot between F1 and G1 can not follow the rules with 1, 2 or 7 at G1. So G1 is 5.",
      set: [[6,5]] },
    // 26
    { hint: "Row 1 can not follow the rules with 1 or 2 at H1. So H1 is 7.",
      set: [[7,7]] },
    // 27
    { hint: "The sum 20 diagonally down and right of B1 can not follow the rules with 1 or 3 at C2. So C2 is 2.",
      set: [[10,2]] },
    // 28
    { hint: "The row and the column of C1 already hold all other numbers. So C1 is 1.",
      set: [[2,1]] },
    // 29
    { hint: "The row and the column of A1 already hold all other numbers. So A1 is 2.",
      set: [[0,2]] },
    // 30
    { hint: "The row and the column of C8 already hold all other numbers. So C8 is 3.",
      set: [[58,3]] },
    // 31
    { hint: "The sum 20 diagonally down and right of B1 can not follow the rules with 6 at G6. So G6 is 1.",
      set: [[46,1]] },
    // 32
    { hint: "The row and the column of H6 already hold all other numbers. So H6 is 6.",
      set: [[47,6]] },
    // 33
    { hint: "The sum 4 diagonally up and right of F4 can not follow the rules with 3 or 4 at H2. So H2 is 1.",
      set: [[15,1]] },
    // 34
    { hint: "The dot between A1 and A2 can not follow the rules with 4 or 6 at A2. So A2 is 3.",
      set: [[8,3]] },
    // 35
    { hint: "The row and the column of A7 already hold all other numbers. So A7 is 5.",
      set: [[48,5]] },
    // 36
    { hint: "The row and the column of H7 already hold all other numbers. So H7 is 3.",
      set: [[55,3]] },
    // 37
    { hint: "The dot between A2 and B2 can not follow the rules with 6 at B2. So B2 is 4.",
      set: [[9,4]] },
    // 38
    { hint: "The gap between G1 and G2 (no dot) can not follow the rules with 6 at G2. So G2 is 7.",
      set: [[14,7]] },
    // 39
    { hint: "The row and the column of F2 already hold all other numbers. So F2 is 6.",
      set: [[13,6]] },
    // 40
    { hint: "The row and the column of G5 already hold all other numbers. So G5 is 2.",
      set: [[38,2]] },
    // 41
    { hint: "The row and the column of H5 already hold all other numbers. So H5 is 5.",
      set: [[39,5]] },
    // 42
    { hint: "The row and the column of H3 already hold all other numbers. So H3 is 4.",
      set: [[23,4]] },
    // 43
    { hint: "The row and the column of H4 already hold all other numbers. So H4 is 2.",
      set: [[31,2]] },
    // 44
    { hint: "The row and the column of F5 already hold all other numbers. So F5 is 7.",
      set: [[37,7]] },
    // 45
    { hint: "The row and the column of F8 already hold all other numbers. So F8 is 1.",
      set: [[61,1]] },
    // 46
    { hint: "The row and the column of F3 already hold all other numbers. So F3 is 5.",
      set: [[21,5]] },
    // 47
    { hint: "Column A can not follow the rules with 6 at A3. So A3 is 1.",
      set: [[16,1]] },
    // 48
    { hint: "The gap between B2 and B3 (no dot) can not follow the rules with 3 at B3. So B3 is 6.",
      set: [[17,6]] },
    // 49
    { hint: "The row and the column of G3 already hold all other numbers. So G3 is 3.",
      set: [[22,3]] },
    // 50
    { hint: "The row and the column of B4 already hold all other numbers. So B4 is 3.",
      set: [[25,3]] },
    // 51
    { hint: "The gap between A4 and B4 (no dot) can not follow the rules with 4 at A4. So A4 is 6.",
      set: [[24,6]] },
    // 52
    { hint: "The row and the column of G4 already hold all other numbers. So G4 is 4.",
      set: [[30,4]] },
    // 53
    { hint: "The row and the column of A8 already hold all other numbers. So A8 is 4.",
      set: [[56,4]] },
    // 54
    { hint: "The row and the column of G8 already hold all other numbers. So G8 is 6.",
      set: [[62,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

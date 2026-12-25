// Sukrokuro, board 08 (size 7, Special rule: sums run diagonally), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 8, {
  size: 7,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo3LCJnIjoiLi4uLiMuLi4uIy4uLi4uLi4uLiMuLi4uLi4uIy4jLi4uLi4jLi4uLi4uLi4uIy4uLiIsImRvdHMiOiIxMDAwMDEyMjAwMzEwMDEwMDMwMDAwMDAwMDAwMDAyMjIwMDAxMDAxMDAwMDAwMDAwIiwic3VtcyI6IjE3OjEyLDM3OjExLDc4OjE4LDExMDo1LDExNjoxNSwxODA6NSIsImQiOjF9fQ',
  steps: [
    // 1
    { hint: "The sum 12 diagonally down and right of E1 can not follow the rules with 1, 2, 3, 4 or 5 at F2. So F2 is 6.",
      set: [[12,6]] },
    // 2
    { hint: "The dot between E2 and F2 can not follow the rules with 1, 2, 3 or 4 at E2. So E2 is 5.",
      set: [[11,5]] },
    // 3
    { hint: "The dot between D2 and E2 can not follow the rules with 1, 2 or 3 at D2. So D2 is 4.",
      set: [[10,4]] },
    // 4
    { hint: "The sum 12 diagonally down and right of E1 can not follow the rules with 1, 2, 3, 4 or 5 at G3. So G3 is 6.",
      set: [[20,6]] },
    // 5
    { hint: "The gap between E2 and E3 (no dot) can not follow the rules with 4 at E3.\nThe dot between D2 and D3 can not follow the rules with 1 or 2 at D3.\nThe dot between D3 and E3 can not follow the rules with 5 at D3. So D3 is 3.",
      set: [[17,3]] },
    // 6
    { hint: "The dot between D3 and D4 can not follow the rules with 1, 5 or 6 at D4. So D4 is 2.",
      set: [[24,2]] },
    // 7
    { hint: "The gap between E2 and E3 (no dot) can not follow the rules with 4 at E3.\nThe dot between D3 and E3 can not follow the rules with 1 at E3. So E3 is 2.",
      set: [[18,2]] },
    // 8
    { hint: "The dot between A2 and A3 can not follow the rules with 5 at A3.\nThe dot between A3 and B3 can not follow the rules with 1 at A3. So A3 is 4.",
      set: [[14,4]] },
    // 9
    { hint: "The dot between A2 and A3 can not follow the rules with 1 or 2 at A2. So A2 is 3.",
      set: [[7,3]] },
    // 10
    { hint: "The gap between A2 and B2 (no dot) can not follow the rules with 2 at B2. So B2 is 1.",
      set: [[8,1]] },
    // 11
    { hint: "The row and the column of G2 already hold all other numbers. So G2 is 2.",
      set: [[13,2]] },
    // 12
    { hint: "The row and the column of B3 already hold all other numbers. So B3 is 5.",
      set: [[15,5]] },
    // 13
    { hint: "The row and the column of C3 already hold all other numbers. So C3 is 1.",
      set: [[16,1]] },
    // 14
    { hint: "The gap between B3 and B4 (no dot) can not follow the rules with 4 or 6 at B4. So B4 is 3.",
      set: [[22,3]] },
    // 15
    { hint: "The gap between B1 and B2 (no dot) can not follow the rules with 2 at B1.\nThe dot between A1 and B1 can not follow the rules with 2 or 6 at A1.\nThe dot between A1 and B1 can not follow the rules with 1 at A1. So A1 is 5.",
      set: [[0,5]] },
    // 16
    { hint: "The gap between D4 and D5 (no dot) can not follow the rules with 1 at D5.\nThe dot between D5 and D6 can not follow the rules with 1 at D6.\nColumn D can not follow the rules with 6 at D1. So D1 is 1.",
      set: [[3,1]] },
    // 17
    { hint: "The dot between G1 and G2 can not follow the rules with 4 at G1. So G1 is 3.",
      set: [[6,3]] },
    // 18
    { hint: "The sum 15 diagonally up and right of B5 can not follow the rules with 4 at F1. So F1 is 2.",
      set: [[5,2]] },
    // 19
    { hint: "The sum 15 diagonally up and right of B5 can not follow the rules with 4 or 6 at C4. So C4 is 5.",
      set: [[23,5]] },
    // 20
    { hint: "The dot between B6 and C6 can not follow the rules with 2, 4 or 6 at C6. So C6 is 3.",
      set: [[37,3]] },
    // 21
    { hint: "The gap between C4 and C5 (no dot) can not follow the rules with 4 or 6 at C5. So C5 is 2.",
      set: [[30,2]] },
    // 22
    { hint: "The sum 18 diagonally down and left of F3 can not follow the rules with 6 at D5. So D5 is 5.",
      set: [[31,5]] },
    // 23
    { hint: "The row and the column of D6 already hold all other numbers. So D6 is 6.",
      set: [[38,6]] },
    // 24
    { hint: "The dot between E5 and E6 can not follow the rules with 1, 4 or 6 at E5. So E5 is 3.",
      set: [[32,3]] },
    // 25
    { hint: "The sum 11 diagonally down and right of C2 can not follow the rules with 1 or 4 at E4. So E4 is 6.",
      set: [[25,6]] },
    // 26
    { hint: "The row and the column of A4 already hold all other numbers. So A4 is 1.",
      set: [[21,1]] },
    // 27
    { hint: "The row and the column of F4 already hold all other numbers. So F4 is 4.",
      set: [[26,4]] },
    // 28
    { hint: "The row and the column of A5 already hold all other numbers. So A5 is 6.",
      set: [[28,6]] },
    // 29
    { hint: "The row and the column of F5 already hold all other numbers. So F5 is 1.",
      set: [[33,1]] },
    // 30
    { hint: "The row and the column of G5 already hold all other numbers. So G5 is 4.",
      set: [[34,4]] },
    // 31
    { hint: "The row and the column of F6 already hold all other numbers. So F6 is 5.",
      set: [[40,5]] },
    // 32
    { hint: "The row and the column of G6 already hold all other numbers. So G6 is 1.",
      set: [[41,1]] },
    // 33
    { hint: "The row and the column of E6 already hold all other numbers. So E6 is 4.",
      set: [[39,4]] },
    // 34
    { hint: "The row and the column of B6 already hold all other numbers. So B6 is 2.",
      set: [[36,2]] },
    // 35
    { hint: "The row and the column of A7 already hold all other numbers. So A7 is 2.",
      set: [[42,2]] },
    // 36
    { hint: "The row and the column of E7 already hold all other numbers. So E7 is 1.",
      set: [[46,1]] },
    // 37
    { hint: "The row and the column of F7 already hold all other numbers. So F7 is 3.",
      set: [[47,3]] },
    // 38
    { hint: "The row and the column of G7 already hold all other numbers. So G7 is 5.",
      set: [[48,5]] },
    // 39
    { hint: "The sum 18 diagonally down and left of F3 can not follow the rules with 6 at B7. So B7 is 4.",
      set: [[43,4]] },
    // 40
    { hint: "The row and the column of B1 already hold all other numbers. So B1 is 6.",
      set: [[1,6]] },
    // 41
    { hint: "The row and the column of C1 already hold all other numbers. So C1 is 4.",
      set: [[2,4]] },
    // 42
    { hint: "The row and the column of C7 already hold all other numbers. So C7 is 6.",
      set: [[44,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

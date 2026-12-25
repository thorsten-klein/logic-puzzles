// Sukrokuro, board 07 (size 6, Special rule: sums run diagonally), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 7, {
  size: 6,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo2LCJnIjoiLi4uLiMuLi4jLi4uIy4uLi4uLiMuLjMuLi4uIy4uLi4uLi4jIiwiZG90cyI6IjEyMDAwMjAwMDIwMDAxMzEwMDAwMjEyMjAwMDAwMDAxMTAwMCIsInN1bXMiOiIxODo0LDMzOjcsNDg6Nyw3Njo0LDExMToxMCwxNDM6MTUiLCJkIjoxfX0',
  steps: [
    // 1
    { hint: "The gap between E3 and E4 (no dot) can not follow the rules with 2 or 4 at E3.\nThe sum 7 diagonally down and right of C2 can not follow the rules with 4 or 5 at D3.\nThe dot between D3 and E3 can not follow the rules with 1 or 3 at D3. So D3 is 2.",
      set: [[15,2]] },
    // 2
    { hint: "The dot between D3 and E3 can not follow the rules with 4 or 5 at E3. So E3 is 1.",
      set: [[16,1]] },
    // 3
    { hint: "The sum 4 diagonally down and left of E1 can not follow the rules with 3, 4 or 5 at D2. So D2 is 1.",
      set: [[9,1]] },
    // 4
    { hint: "The dot between C3 and D3 can not follow the rules with 4 or 5 at C3. So C3 is 3.",
      set: [[14,3]] },
    // 5
    { hint: "The dot between B3 and C3 can not follow the rules with 5 at B3. So B3 is 4.",
      set: [[13,4]] },
    // 6
    { hint: "The row and the column of F3 already hold all other numbers. So F3 is 5.",
      set: [[17,5]] },
    // 7
    { hint: "The gap between B2 and B3 (no dot) can not follow the rules with 3 or 5 at B2. So B2 is 2.",
      set: [[7,2]] },
    // 8
    { hint: "The sum 7 diagonally up and right of A3 can not follow the rules with 1, 2 or 4 at C1. So C1 is 5.",
      set: [[2,5]] },
    // 9
    { hint: "The gap between C1 and D1 (no dot) can not follow the rules with 4 at D1. So D1 is 3.",
      set: [[3,3]] },
    // 10
    { hint: "The row and the column of B1 already hold all other numbers. So B1 is 1.",
      set: [[1,1]] },
    // 11
    { hint: "The dot between A1 and B1 can not follow the rules with 4 at A1. So A1 is 2.",
      set: [[0,2]] },
    // 12
    { hint: "The row and the column of F1 already hold all other numbers. So F1 is 4.",
      set: [[5,4]] },
    // 13
    { hint: "The row and the column of F2 already hold all other numbers. So F2 is 3.",
      set: [[11,3]] },
    // 14
    { hint: "The gap between E2 and F2 (no dot) can not follow the rules with 4 at E2. So E2 is 5.",
      set: [[10,5]] },
    // 15
    { hint: "The row and the column of A2 already hold all other numbers. So A2 is 4.",
      set: [[6,4]] },
    // 16
    { hint: "The sum 10 diagonally up and left of D5 can not follow the rules with 1 or 4 at C4. So C4 is 2.",
      set: [[20,2]] },
    // 17
    { hint: "The row and the column of F4 already hold all other numbers. So F4 is 1.",
      set: [[23,1]] },
    // 18
    { hint: "The row and the column of A4 already hold all other numbers. So A4 is 5.",
      set: [[18,5]] },
    // 19
    { hint: "The row and the column of D4 already hold all other numbers. So D4 is 4.",
      set: [[21,4]] },
    // 20
    { hint: "The row and the column of F5 already hold all other numbers. So F5 is 2.",
      set: [[29,2]] },
    // 21
    { hint: "The row and the column of E5 already hold all other numbers. So E5 is 4.",
      set: [[28,4]] },
    // 22
    { hint: "The row and the column of C5 already hold all other numbers. So C5 is 1.",
      set: [[26,1]] },
    // 23
    { hint: "The row and the column of A5 already hold all other numbers. So A5 is 3.",
      set: [[24,3]] },
    // 24
    { hint: "The row and the column of B5 already hold all other numbers. So B5 is 5.",
      set: [[25,5]] },
    // 25
    { hint: "The row and the column of A6 already hold all other numbers. So A6 is 1.",
      set: [[30,1]] },
    // 26
    { hint: "The row and the column of B6 already hold all other numbers. So B6 is 3.",
      set: [[31,3]] },
    // 27
    { hint: "The row and the column of C6 already hold all other numbers. So C6 is 4.",
      set: [[32,4]] },
    // 28
    { hint: "The row and the column of D6 already hold all other numbers. So D6 is 5.",
      set: [[33,5]] },
    // 29
    { hint: "The row and the column of E6 already hold all other numbers. So E6 is 2.",
      set: [[34,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

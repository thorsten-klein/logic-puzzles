// Sukrokuro, board 06 (size 5, Special rule: sums run diagonally), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 6, {
  size: 5,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo1LCJnIjoiIy4uLi4uLiMuLi4uLi4jLjEuIy4uIy4uLiIsImRvdHMiOiIwMjAzMjEyMDEwMzMzMDAzMDAwMjAwMTAwIiwic3VtcyI6IjE6NiwyOTo3LDU5OjMsNzU6Niw4NDo5IiwiZCI6MX19',
  steps: [
    // 1
    { hint: "The dot between B3 and B4 can not follow the rules with 3 or 4 at B3. So B3 is 2.",
      set: [[11,2]] },
    // 2
    { hint: "The dot between B2 and B3 can not follow the rules with 4 at B2. So B2 is 3.",
      set: [[6,3]] },
    // 3
    { hint: "The row and the column of B1 already hold all other numbers. So B1 is 4.",
      set: [[1,4]] },
    // 4
    { hint: "The sum 6 diagonally down and right of A1 can not follow the rules with 1 or 4 at C3. So C3 is 3.",
      set: [[12,3]] },
    // 5
    { hint: "The dot between A3 and B3 can not follow the rules with 4 at A3. So A3 is 1.",
      set: [[10,1]] },
    // 6
    { hint: "The row and the column of D3 already hold all other numbers. So D3 is 4.",
      set: [[13,4]] },
    // 7
    { hint: "The gap between A2 and A3 (no dot) can not follow the rules with 2 at A2. So A2 is 4.",
      set: [[5,4]] },
    // 8
    { hint: "The sum 9 diagonally up and right of B5 can not follow the rules with 2 at E2. So E2 is 1.",
      set: [[9,1]] },
    // 9
    { hint: "The row and the column of D2 already hold all other numbers. So D2 is 2.",
      set: [[8,2]] },
    // 10
    { hint: "The gap between C1 and D1 (no dot) can not follow the rules with 2 at C1. So C1 is 1.",
      set: [[2,1]] },
    // 11
    { hint: "The row and the column of D1 already hold all other numbers. So D1 is 3.",
      set: [[3,3]] },
    // 12
    { hint: "The row and the column of E1 already hold all other numbers. So E1 is 2.",
      set: [[4,2]] },
    // 13
    { hint: "The row and the column of D5 already hold all other numbers. So D5 is 1.",
      set: [[23,1]] },
    // 14
    { hint: "The dot between A3 and A4 can not follow the rules with 3 at A4. So A4 is 2.",
      set: [[15,2]] },
    // 15
    { hint: "The row and the column of C4 already hold all other numbers. So C4 is 4.",
      set: [[17,4]] },
    // 16
    { hint: "The row and the column of E4 already hold all other numbers. So E4 is 3.",
      set: [[19,3]] },
    // 17
    { hint: "The row and the column of A5 already hold all other numbers. So A5 is 3.",
      set: [[20,3]] },
    // 18
    { hint: "The row and the column of C5 already hold all other numbers. So C5 is 2.",
      set: [[22,2]] },
    // 19
    { hint: "The row and the column of E5 already hold all other numbers. So E5 is 4.",
      set: [[24,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

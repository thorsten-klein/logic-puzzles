// Sukrokuro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 2, {
  size: 6,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo2LCJnIjoiNS4uIy4uLiMuLi4uLi4uLiMuLi4uLi4jLi4jLi4uIy4uLi4uIiwiZG90cyI6IjIxMjAzMjIwMDMxMDEyMzAwMDIwMDMwMDEyMDAzMDAxMDEwMCIsInN1bXMiOiIxNToxMiw0Nzo1In19',
  steps: [
    // 1
    { hint: "The dot between A1 and A2 can not follow the rules with 1, 2 or 3 at A2. So A2 is 4.",
      set: [[6,4]] },
    // 2
    { hint: "The dot between A2 and A3 can not follow the rules with 1 or 2 at A3. So A3 is 3.",
      set: [[12,3]] },
    // 3
    { hint: "The gap between A3 and A4 (no dot) can not follow the rules with 2 at A4. So A4 is 1.",
      set: [[18,1]] },
    // 4
    { hint: "The row and the column of A5 already hold all other numbers. So A5 is 2.",
      set: [[24,2]] },
    // 5
    { hint: "The dot between A5 and B5 can not follow the rules with 4 or 5 at B5.\nThe sum 12 below B2 can not follow the rules with 3 at B5. So B5 is 1.",
      set: [[25,1]] },
    // 6
    { hint: "The dot between B5 and B6 can not follow the rules with 3, 4 or 5 at B6. So B6 is 2.",
      set: [[31,2]] },
    // 7
    { hint: "The gap between A1 and B1 (no dot) can not follow the rules with 4 at B1. So B1 is 3.",
      set: [[1,3]] },
    // 8
    { hint: "The dot between A3 and B3 can not follow the rules with 5 at B3. So B3 is 4.",
      set: [[13,4]] },
    // 9
    { hint: "The row and the column of B4 already hold all other numbers. So B4 is 5.",
      set: [[19,5]] },
    // 10
    { hint: "The sum 5 below F4 can not follow the rules with 3 or 5 at F5. So F5 is 4.",
      set: [[29,4]] },
    // 11
    { hint: "The dot between E5 and E6 can not follow the rules with 1, 3 or 5 at E6. So E6 is 4.",
      set: [[34,4]] },
    // 12
    { hint: "Row 1 can not follow the rules with 1 or 2 at C1. So C1 is 4.",
      set: [[2,4]] },
    // 13
    { hint: "Row 4 can not follow the rules with 2 or 3 at D4. So D4 is 4.",
      set: [[21,4]] },
    // 14
    { hint: "The gap between C4 and D4 (no dot) can not follow the rules with 3 at C4. So C4 is 2.",
      set: [[20,2]] },
    // 15
    { hint: "The row and the column of E4 already hold all other numbers. So E4 is 3.",
      set: [[22,3]] },
    // 16
    { hint: "The row and the column of E5 already hold all other numbers. So E5 is 5.",
      set: [[28,5]] },
    // 17
    { hint: "The row and the column of D5 already hold all other numbers. So D5 is 3.",
      set: [[27,3]] },
    // 18
    { hint: "The gap between B3 and C3 (no dot) can not follow the rules with 5 at C3. So C3 is 1.",
      set: [[14,1]] },
    // 19
    { hint: "The dot between D2 and D3 can not follow the rules with 2 or 5 at D2. So D2 is 1.",
      set: [[9,1]] },
    // 20
    { hint: "The row and the column of E2 already hold all other numbers. So E2 is 2.",
      set: [[10,2]] },
    // 21
    { hint: "The row and the column of E1 already hold all other numbers. So E1 is 1.",
      set: [[4,1]] },
    // 22
    { hint: "The row and the column of F1 already hold all other numbers. So F1 is 2.",
      set: [[5,2]] },
    // 23
    { hint: "The row and the column of F3 already hold all other numbers. So F3 is 5.",
      set: [[17,5]] },
    // 24
    { hint: "The row and the column of F2 already hold all other numbers. So F2 is 3.",
      set: [[11,3]] },
    // 25
    { hint: "The row and the column of C2 already hold all other numbers. So C2 is 5.",
      set: [[8,5]] },
    // 26
    { hint: "The row and the column of D3 already hold all other numbers. So D3 is 2.",
      set: [[15,2]] },
    // 27
    { hint: "The row and the column of C6 already hold all other numbers. So C6 is 3.",
      set: [[32,3]] },
    // 28
    { hint: "The row and the column of D6 already hold all other numbers. So D6 is 5.",
      set: [[33,5]] },
    // 29
    { hint: "The row and the column of F6 already hold all other numbers. So F6 is 1.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

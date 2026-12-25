// Sukrokuro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 1, {
  size: 5,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo1LCJnIjoiLi4uLiMuIy4uNC4uLiMuIy4uLi4uLiMuLiIsImRvdHMiOiIxMDIyMDAwMTAwMTIyMDIwMDEyMDEwMDEwIiwic3VtcyI6IjEyOjkifX0',
  steps: [
    // 1
    { hint: "The gap between D2 and E2 (no dot) can not follow the rules with 3 at D2.\nThe sum 9 right of B2 can not follow the rules with 1 at D2. So D2 is 2.",
      set: [[8,2]] },
    // 2
    { hint: "The sum 9 right of B2 can not follow the rules with 1 at C2. So C2 is 3.",
      set: [[7,3]] },
    // 3
    { hint: "The row and the column of A2 already hold all other numbers. So A2 is 1.",
      set: [[5,1]] },
    // 4
    { hint: "The gap between C2 and C3 (no dot) can not follow the rules with 2 or 4 at C3. So C3 is 1.",
      set: [[12,1]] },
    // 5
    { hint: "The gap between E2 and E3 (no dot) can not follow the rules with 3 at E3. So E3 is 2.",
      set: [[14,2]] },
    // 6
    { hint: "The dot between C3 and C4 can not follow the rules with 4 at C4. So C4 is 2.",
      set: [[17,2]] },
    // 7
    { hint: "The row and the column of C1 already hold all other numbers. So C1 is 4.",
      set: [[2,4]] },
    // 8
    { hint: "The gap between A1 and A2 (no dot) can not follow the rules with 2 at A1. So A1 is 3.",
      set: [[0,3]] },
    // 9
    { hint: "The row and the column of D1 already hold all other numbers. So D1 is 1.",
      set: [[3,1]] },
    // 10
    { hint: "The row and the column of B1 already hold all other numbers. So B1 is 2.",
      set: [[1,2]] },
    // 11
    { hint: "The row and the column of A3 already hold all other numbers. So A3 is 4.",
      set: [[10,4]] },
    // 12
    { hint: "The row and the column of B3 already hold all other numbers. So B3 is 3.",
      set: [[11,3]] },
    // 13
    { hint: "The row and the column of A5 already hold all other numbers. So A5 is 2.",
      set: [[20,2]] },
    // 14
    { hint: "The dot between B3 and B4 can not follow the rules with 1 at B4. So B4 is 4.",
      set: [[16,4]] },
    // 15
    { hint: "The row and the column of D4 already hold all other numbers. So D4 is 3.",
      set: [[18,3]] },
    // 16
    { hint: "The row and the column of E4 already hold all other numbers. So E4 is 1.",
      set: [[19,1]] },
    // 17
    { hint: "The row and the column of B5 already hold all other numbers. So B5 is 1.",
      set: [[21,1]] },
    // 18
    { hint: "The row and the column of D5 already hold all other numbers. So D5 is 4.",
      set: [[23,4]] },
    // 19
    { hint: "The row and the column of E5 already hold all other numbers. So E5 is 3.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

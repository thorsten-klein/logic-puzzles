// Sukrokuro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo1LCJnIjoiLi4uLiMuLi4jLiMuLi4uLi4jLi4uIy4uLiIsImRvdHMiOiIwMTMwMDEyMDAwMDEwMTIxMDAxMDAwMDEwIiwic3VtcyI6IjE3OjgifX0',
  steps: [
    // 1
    { hint: "Column D can not follow the rules with 1, 3 or 4 at D1. So D1 is 2.",
      set: [[3,2]] },
    // 2
    { hint: "The dot between C1 and D1 can not follow the rules with 4 at C1. So C1 is 3.",
      set: [[2,3]] },
    // 3
    { hint: "The dot between B1 and C1 can not follow the rules with 1 at B1. So B1 is 4.",
      set: [[1,4]] },
    // 4
    { hint: "Row 1 can not follow the rules with 2, 3 or 4 at A1. So A1 is 1.",
      set: [[0,1]] },
    // 5
    { hint: "The dot between A2 and B2 can not follow the rules with 4 at A2. So A2 is 3.",
      set: [[5,3]] },
    // 6
    { hint: "The dot between A2 and B2 can not follow the rules with 1 at B2. So B2 is 2.",
      set: [[6,2]] },
    // 7
    { hint: "The dot between C1 and C2 can not follow the rules with 1 at C2. So C2 is 4.",
      set: [[7,4]] },
    // 8
    { hint: "Row 2 can not follow the rules with 2, 3 or 4 at E2. So E2 is 1.",
      set: [[9,1]] },
    // 9
    { hint: "The dot between B3 and C3 can not follow the rules with 1 at C3. So C3 is 2.",
      set: [[12,2]] },
    // 10
    { hint: "Column C can not follow the rules with 2, 3 or 4 at C5. So C5 is 1.",
      set: [[22,1]] },
    // 11
    { hint: "The gap between C3 and D3 (no dot) can not follow the rules with 1 or 3 at D3. So D3 is 4.",
      set: [[13,4]] },
    // 12
    { hint: "Row 5 can not follow the rules with 1 at D5. So D5 is 3.",
      set: [[23,3]] },
    // 13
    { hint: "Column D can not follow the rules with 2, 3 or 4 at D4. So D4 is 1.",
      set: [[18,1]] },
    // 14
    { hint: "Row 4 can not follow the rules with 1 at B4. So B4 is 3.",
      set: [[16,3]] },
    // 15
    { hint: "Column B can not follow the rules with 2, 3 or 4 at B3. So B3 is 1.",
      set: [[11,1]] },
    // 16
    { hint: "Row 3 can not follow the rules with 1, 2 or 4 at E3. So E3 is 3.",
      set: [[14,3]] },
    // 17
    { hint: "The dot between D4 and E4 can not follow the rules with 4 at E4. So E4 is 2.",
      set: [[19,2]] },
    // 18
    { hint: "Row 4 can not follow the rules with 2 at A4. So A4 is 4.",
      set: [[15,4]] },
    // 19
    { hint: "Column A can not follow the rules with 1, 3 or 4 at A5. So A5 is 2.",
      set: [[20,2]] },
    // 20
    { hint: "Row 5 can not follow the rules with 1, 2 or 3 at E5. So E5 is 4.",
      set: [[24,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

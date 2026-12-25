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
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo2LCJnIjoiLi4jLi4uLi4uIy4uLi4uLiMuLi4uLi4jLiMuLi4uIy4uLi4uIiwiZG90cyI6IjIwMDEwMDEyMDAwMjIxMzIwMDAwMTIyMDAwMDEwMjAwMDAxMCIsInN1bXMiOiIxMDo3LDM4OjQsNjY6MTEsOTQ6OSwxMDA6NiIsImQiOjF9fQ',
  steps: [
    // 1
    { hint: "Row 5 can not follow the rules with 4 or 5 at D5. So D5 is 3.",
      set: [[27,3]] },
    // 2
    { hint: "The sum 11 diagonally down and left of E3 can not follow the rules with 1 at C5. So C5 is 5.",
      set: [[26,5]] },
    // 3
    { hint: "The sum 9 diagonally down and left of F4 can not follow the rules with 2 at E5. So E5 is 4.",
      set: [[28,4]] },
    // 4
    { hint: "The sum 9 diagonally down and left of F4 can not follow the rules with 1 at D6. So D6 is 5.",
      set: [[33,5]] },
    // 5
    { hint: "The dot between D4 and D5 can not follow the rules with 1 at D4. So D4 is 2.",
      set: [[21,2]] },
    // 6
    { hint: "The dot between D3 and D4 can not follow the rules with 4 at D3. So D3 is 1.",
      set: [[15,1]] },
    // 7
    { hint: "Column D can not follow the rules with 1, 2, 3 or 5 at D1. So D1 is 4.",
      set: [[3,4]] },
    // 8
    { hint: "The dot between C3 and D3 can not follow the rules with 3 or 4 at C3. So C3 is 2.",
      set: [[14,2]] },
    // 9
    { hint: "The gap between C2 and C3 (no dot) can not follow the rules with 1 or 3 at C2. So C2 is 4.",
      set: [[8,4]] },
    // 10
    { hint: "The dot between B2 and B3 can not follow the rules with 1 at B2. So B2 is 2.",
      set: [[7,2]] },
    // 11
    { hint: "The dot between A1 and A2 can not follow the rules with 1, 3 or 5 at A1. So A1 is 2.",
      set: [[0,2]] },
    // 12
    { hint: "Row 5 can not follow the rules with 3, 4 or 5 at A5. So A5 is 1.",
      set: [[24,1]] },
    // 13
    { hint: "Row 5 can not follow the rules with 1, 3, 4 or 5 at F5. So F5 is 2.",
      set: [[29,2]] },
    // 14
    { hint: "Column E can not follow the rules with 1, 3, 4 or 5 at E6. So E6 is 2.",
      set: [[34,2]] },
    // 15
    { hint: "The gap between A1 and B1 (no dot) can not follow the rules with 1 or 3 at B1. So B1 is 5.",
      set: [[1,5]] },
    // 16
    { hint: "The dot between A1 and A2 can not follow the rules with 5 at A2. So A2 is 3.",
      set: [[6,3]] },
    // 17
    { hint: "The dot between D1 and E1 can not follow the rules with 1 at E1. So E1 is 3.",
      set: [[4,3]] },
    // 18
    { hint: "Row 1 can not follow the rules with 2, 3, 4 or 5 at F1. So F1 is 1.",
      set: [[5,1]] },
    // 19
    { hint: "Column F can not follow the rules with 1 at F2. So F2 is 5.",
      set: [[11,5]] },
    // 20
    { hint: "Row 2 can not follow the rules with 2, 3, 4 or 5 at E2. So E2 is 1.",
      set: [[10,1]] },
    // 21
    { hint: "Column E can not follow the rules with 1, 3 or 4 at E4. So E4 is 5.",
      set: [[22,5]] },
    // 22
    { hint: "Row 4 can not follow the rules with 5 at A4. So A4 is 4.",
      set: [[18,4]] },
    // 23
    { hint: "Column A can not follow the rules with 1, 2, 3 or 4 at A3. So A3 is 5.",
      set: [[12,5]] },
    // 24
    { hint: "The dot between B2 and B3 can not follow the rules with 4 at B3. So B3 is 3.",
      set: [[13,3]] },
    // 25
    { hint: "Row 3 can not follow the rules with 1, 2, 3 or 5 at F3. So F3 is 4.",
      set: [[17,4]] },
    // 26
    { hint: "Row 4 can not follow the rules with 4 at B4. So B4 is 1.",
      set: [[19,1]] },
    // 27
    { hint: "Column B can not follow the rules with 1, 2, 3 or 5 at B6. So B6 is 4.",
      set: [[31,4]] },
    // 28
    { hint: "Row 4 can not follow the rules with 1 at C4. So C4 is 3.",
      set: [[20,3]] },
    // 29
    { hint: "Column C can not follow the rules with 2, 3, 4 or 5 at C6. So C6 is 1.",
      set: [[32,1]] },
    // 30
    { hint: "Row 6 can not follow the rules with 1, 2, 4 or 5 at F6. So F6 is 3.",
      set: [[35,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Sukrokuro, board 06 (size 6, Special rule: sums run diagonally), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo2LCJnIjoiLi4uLi4jLi4jLi4uLi4uLiMuLi4uIy4uIy4uLi4uLiMuLi4uIiwiZG90cyI6IjMyMDEyMDEwMDIxMjMyMTAwMDEwMjAzMjAxMDAxMDAwMDAwMCIsInN1bXMiOiIyMjoyMCwzMzo2LDY3OjYsODU6OCw4Nzo1LDk2OjExIiwiZCI6MX19',
  steps: [
    // 1
    { hint: "Row 5 can not follow the rules with 2, 3, 4 or 5 at D5. So D5 is 1.",
      set: [[27,1]] },
    // 2
    { hint: "The dot between E4 and E5 can not follow the rules with 1 at E4. So E4 is 2.",
      set: [[22,2]] },
    // 3
    { hint: "The dot between E4 and E5 can not follow the rules with 4 or 5 at E5. So E5 is 3.",
      set: [[28,3]] },
    // 4
    { hint: "The sum 6 diagonally down and right of C2 can not follow the rules with 3, 4 or 5 at D3. So D3 is 2.",
      set: [[15,2]] },
    // 5
    { hint: "The dot between D2 and D3 can not follow the rules with 4 or 5 at D2. So D2 is 3.",
      set: [[9,3]] },
    // 6
    { hint: "The gap between D1 and D2 (no dot) can not follow the rules with 4 at D1. So D1 is 5.",
      set: [[3,5]] },
    // 7
    { hint: "Column D can not follow the rules with 1, 2, 3 or 5 at D6. So D6 is 4.",
      set: [[33,4]] },
    // 8
    { hint: "The dot between D1 and E1 can not follow the rules with 1 at E1. So E1 is 4.",
      set: [[4,4]] },
    // 9
    { hint: "The dot between E1 and E2 can not follow the rules with 1 at E2. So E2 is 5.",
      set: [[10,5]] },
    // 10
    { hint: "Column E can not follow the rules with 2, 3, 4 or 5 at E6. So E6 is 1.",
      set: [[34,1]] },
    // 11
    { hint: "The dot between E2 and F2 can not follow the rules with 1 or 2 at F2. So F2 is 4.",
      set: [[11,4]] },
    // 12
    { hint: "The dot between F4 and F5 can not follow the rules with 5 at F5. So F5 is 2.",
      set: [[29,2]] },
    // 13
    { hint: "The gap between F5 and F6 (no dot) can not follow the rules with 3 at F6. So F6 is 5.",
      set: [[35,5]] },
    // 14
    { hint: "The dot between F2 and F3 can not follow the rules with 1 at F3. So F3 is 3.",
      set: [[17,3]] },
    // 15
    { hint: "Column F can not follow the rules with 3, 4 or 5 at F4. So F4 is 1.",
      set: [[23,1]] },
    // 16
    { hint: "The dot between C3 and D3 can not follow the rules with 4 or 5 at C3. So C3 is 1.",
      set: [[14,1]] },
    // 17
    { hint: "The gap between C6 and D6 (no dot) can not follow the rules with 3 at C6. So C6 is 2.",
      set: [[32,2]] },
    // 18
    { hint: "Column C can not follow the rules with 1 or 2 at C1. So C1 is 3.",
      set: [[2,3]] },
    // 19
    { hint: "Row 6 can not follow the rules with 1, 2, 4 or 5 at A6. So A6 is 3.",
      set: [[30,3]] },
    // 20
    { hint: "Row 4 can not follow the rules with 4 or 5 at B4. So B4 is 3.",
      set: [[19,3]] },
    // 21
    { hint: "The gap between B1 and C1 (no dot) can not follow the rules with 2 at B1. So B1 is 1.",
      set: [[1,1]] },
    // 22
    { hint: "Row 1 can not follow the rules with 1, 3, 4 or 5 at A1. So A1 is 2.",
      set: [[0,2]] },
    // 23
    { hint: "Row 2 can not follow the rules with 4 or 5 at A2. So A2 is 1.",
      set: [[6,1]] },
    // 24
    { hint: "Row 2 can not follow the rules with 1, 3, 4 or 5 at B2. So B2 is 2.",
      set: [[7,2]] },
    // 25
    { hint: "The dot between B3 and B4 can not follow the rules with 5 at B3. So B3 is 4.",
      set: [[13,4]] },
    // 26
    { hint: "Column B can not follow the rules with 1, 2, 3 or 4 at B5. So B5 is 5.",
      set: [[25,5]] },
    // 27
    { hint: "Row 3 can not follow the rules with 4 at A3. So A3 is 5.",
      set: [[12,5]] },
    // 28
    { hint: "Column A can not follow the rules with 1, 2, 3 or 5 at A4. So A4 is 4.",
      set: [[18,4]] },
    // 29
    { hint: "Row 4 can not follow the rules with 4 at C4. So C4 is 5.",
      set: [[20,5]] },
    // 30
    { hint: "Column C can not follow the rules with 1, 2, 3 or 5 at C5. So C5 is 4.",
      set: [[26,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

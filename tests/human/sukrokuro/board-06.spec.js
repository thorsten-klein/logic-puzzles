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
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo1LCJnIjoiLi4jLi4uIy4uLiMuLi4uLi4uLiMuLi4jLiIsImRvdHMiOiIxMDAxMjAwMTIwMDMwMzAwMDAwMDAwMDAwIiwic3VtcyI6Ijk6MiwyNTo5LDQxOjcsNzk6Niw5NTo3IiwiZCI6MX19',
  steps: [
    // 1
    { hint: "The sum 2 diagonally down and right of C1 can not follow the rules with 2, 3 or 4 at D2. So D2 is 1.",
      set: [[8,1]] },
    // 2
    { hint: "The dot between C2 and D2 can not follow the rules with 3 or 4 at C2. So C2 is 2.",
      set: [[7,2]] },
    // 3
    { hint: "The gap between C2 and C3 (no dot) can not follow the rules with 1 or 3 at C3. So C3 is 4.",
      set: [[12,4]] },
    // 4
    { hint: "The dot between D2 and D3 can not follow the rules with 3 at D3. So D3 is 2.",
      set: [[13,2]] },
    // 5
    { hint: "The dot between B3 and C3 can not follow the rules with 1 at B3. So B3 is 3.",
      set: [[11,3]] },
    // 6
    { hint: "Row 3 can not follow the rules with 2, 3 or 4 at E3. So E3 is 1.",
      set: [[14,1]] },
    // 7
    { hint: "The gap between C3 and C4 (no dot) can not follow the rules with 3 at C4. So C4 is 1.",
      set: [[17,1]] },
    // 8
    { hint: "Column C can not follow the rules with 1, 2 or 4 at C5. So C5 is 3.",
      set: [[22,3]] },
    // 9
    { hint: "The dot between D3 and D4 can not follow the rules with 4 at D4. So D4 is 3.",
      set: [[18,3]] },
    // 10
    { hint: "Column D can not follow the rules with 1, 2 or 3 at D1. So D1 is 4.",
      set: [[3,4]] },
    // 11
    { hint: "The dot between D1 and E1 can not follow the rules with 2 at E1. So E1 is 3.",
      set: [[4,3]] },
    // 12
    { hint: "Column E can not follow the rules with 3 at E2. So E2 is 4.",
      set: [[9,4]] },
    // 13
    { hint: "Row 2 can not follow the rules with 1, 2 or 4 at A2. So A2 is 3.",
      set: [[5,3]] },
    // 14
    { hint: "Column E can not follow the rules with 1 or 4 at E5. So E5 is 2.",
      set: [[24,2]] },
    // 15
    { hint: "The gap between A1 and A2 (no dot) can not follow the rules with 2 at A1. So A1 is 1.",
      set: [[0,1]] },
    // 16
    { hint: "Row 1 can not follow the rules with 1, 3 or 4 at B1. So B1 is 2.",
      set: [[1,2]] },
    // 17
    { hint: "Row 4 can not follow the rules with 4 at A4. So A4 is 2.",
      set: [[15,2]] },
    // 18
    { hint: "Column A can not follow the rules with 1, 2 or 3 at A5. So A5 is 4.",
      set: [[20,4]] },
    // 19
    { hint: "Row 4 can not follow the rules with 1 at B4. So B4 is 4.",
      set: [[16,4]] },
    // 20
    { hint: "Column B can not follow the rules with 2, 3 or 4 at B5. So B5 is 1.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

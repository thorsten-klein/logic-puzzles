// Sukrokuro, board 06 (size 6, Special rule: sums run diagonally), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo2LCJnIjoiLi4uLi4jLi4uLiMuLi4uIy4uIy4uLi4uLiMuLi4uLi4jLi4uIiwiZG90cyI6IjAxMzMwMDIyMTAwMjEyMDAwMDAxMjMyMDAwMDEzMjEwMDAxMCIsInN1bXMiOiI2MTo0LDYzOjQsNzI6MTAsMTI4OjQiLCJkIjoxfX0',
  steps: [
    // 1
    { hint: "Column F can not follow the rules with 1, 2, 3 or 4 at F4. So F4 is 5.",
      set: [[23,5]] },
    // 2
    { hint: "Column F can not follow the rules with 1, 2 or 3 at F6. So F6 is 4.",
      set: [[35,4]] },
    // 3
    { hint: "The dot between F5 and F6 can not follow the rules with 1 or 2 at F5. So F5 is 3.",
      set: [[29,3]] },
    // 4
    { hint: "The sum 4 diagonally down and right of D3 can not follow the rules with 2 or 3 at E4. So E4 is 1.",
      set: [[22,1]] },
    // 5
    { hint: "The dot between D4 and E4 can not follow the rules with 3 or 4 at D4. So D4 is 2.",
      set: [[21,2]] },
    // 6
    { hint: "The gap between C4 and D4 (no dot) can not follow the rules with 3 at C4. So C4 is 4.",
      set: [[20,4]] },
    // 7
    { hint: "Row 4 can not follow the rules with 1, 2, 4 or 5 at B4. So B4 is 3.",
      set: [[19,3]] },
    // 8
    { hint: "The dot between C4 and C5 can not follow the rules with 1 or 2 at C5. So C5 is 5.",
      set: [[26,5]] },
    // 9
    { hint: "The dot between D4 and D5 can not follow the rules with 4 at D5. So D5 is 1.",
      set: [[27,1]] },
    // 10
    { hint: "The dot between E4 and E5 can not follow the rules with 4 at E5. So E5 is 2.",
      set: [[28,2]] },
    // 11
    { hint: "Row 5 can not follow the rules with 1, 2, 3 or 5 at A5. So A5 is 4.",
      set: [[24,4]] },
    // 12
    { hint: "The dot between E5 and E6 can not follow the rules with 5 at E6. So E6 is 3.",
      set: [[34,3]] },
    // 13
    { hint: "Row 6 can not follow the rules with 3 or 4 at D6. So D6 is 5.",
      set: [[33,5]] },
    // 14
    { hint: "The sum 10 diagonally up and right of A4 can not follow the rules with 2 at B3. So B3 is 4.",
      set: [[13,4]] },
    // 15
    { hint: "Column E can not follow the rules with 1, 2, 3 or 5 at E1. So E1 is 4.",
      set: [[4,4]] },
    // 16
    { hint: "Column D can not follow the rules with 1, 2 or 5 at D1. So D1 is 3.",
      set: [[3,3]] },
    // 17
    { hint: "Column D can not follow the rules with 1, 2, 3 or 5 at D2. So D2 is 4.",
      set: [[9,4]] },
    // 18
    { hint: "Column E can not follow the rules with 1, 2 or 3 at E3. So E3 is 5.",
      set: [[16,5]] },
    // 19
    { hint: "The dot between C1 and D1 can not follow the rules with 1 at C1. So C1 is 2.",
      set: [[2,2]] },
    // 20
    { hint: "The dot between B1 and C1 can not follow the rules with 5 at B1. So B1 is 1.",
      set: [[1,1]] },
    // 21
    { hint: "Row 1 can not follow the rules with 1, 2, 3 or 4 at A1. So A1 is 5.",
      set: [[0,5]] },
    // 22
    { hint: "Row 6 can not follow the rules with 2 or 3 at A6. So A6 is 1.",
      set: [[30,1]] },
    // 23
    { hint: "Row 6 can not follow the rules with 5 at B6. So B6 is 2.",
      set: [[31,2]] },
    // 24
    { hint: "Column B can not follow the rules with 1, 2 or 3 at B2. So B2 is 5.",
      set: [[7,5]] },
    // 25
    { hint: "The dot between C2 and D2 can not follow the rules with 1 at C2. So C2 is 3.",
      set: [[8,3]] },
    // 26
    { hint: "Row 2 can not follow the rules with 3 at A2. So A2 is 2.",
      set: [[6,2]] },
    // 27
    { hint: "Column A can not follow the rules with 1, 2, 4 or 5 at A3. So A3 is 3.",
      set: [[12,3]] },
    // 28
    { hint: "Row 2 can not follow the rules with 2, 3, 4 or 5 at F2. So F2 is 1.",
      set: [[11,1]] },
    // 29
    { hint: "Column C can not follow the rules with 2 at C3. So C3 is 1.",
      set: [[14,1]] },
    // 30
    { hint: "Row 3 can not follow the rules with 1, 3, 4 or 5 at F3. So F3 is 2.",
      set: [[17,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

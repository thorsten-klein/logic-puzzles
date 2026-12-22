// Sukrokuro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo2LCJnIjoiIy4uLi4uLiMuLi4uLi4jLi4uLi4uIy4uLi4uLiMuLi4uLi4jIiwiZG90cyI6IjAxMDEzMDAwMDMyMDIyMDEyMjIzMDAwMDAyMTIwMDAxMDAwMCIsInN1bXMiOiIxNToxMCJ9fQ',
  steps: [
    // 1
    { hint: "Column B can not follow the rules with 1, 2, 3 or 4 at B1. So B1 is 5.",
      set: [[1,5]] },
    // 2
    { hint: "The dot between B1 and C1 can not follow the rules with 1, 2 or 3 at C1. So C1 is 4.",
      set: [[2,4]] },
    // 3
    { hint: "Suppose D1 is 2. Then:\n(1 steps before)\nRow 1 can not follow the rules with 2 at F1. F1 is 1 or 3.\nColumn D can not follow the rules with 2 at D2. D2 is 1, 3, 4 or 5.\nColumn D can not follow the rules with 2 at D3. D3 is 1, 3, 4 or 5.\nColumn D can not follow the rules with 2 at D5. D5 is 1, 3 or 4.\nColumn D can not follow the rules with 2 at D6. D6 is 1, 3, 4 or 5.\nThe gap between D1 and D2 (no dot) can not follow the rules with 1 or 3 at D2. D2 is 4 or 5.\nNow the dot between E1 and F1 can not be filled by the rules.\nSo D1 is not 2.\nSo D1 is 1.",
      set: [[3,1]] },
    // 4
    { hint: "The dot between D1 and E1 can not follow the rules with 3 at E1. So E1 is 2.",
      set: [[4,2]] },
    // 5
    { hint: "Row 1 can not follow the rules with 1, 2, 4 or 5 at F1. So F1 is 3.",
      set: [[5,3]] },
    // 6
    { hint: "The dot between D2 and E2 can not follow the rules with 3 or 5 at D2. So D2 is 4.",
      set: [[9,4]] },
    // 7
    { hint: "The dot between D2 and E2 can not follow the rules with 1 at E2. So E2 is 3.",
      set: [[10,3]] },
    // 8
    { hint: "The dot between E2 and E3 can not follow the rules with 1 or 5 at E3. So E3 is 4.",
      set: [[16,4]] },
    // 9
    { hint: "The dot between E3 and E4 can not follow the rules with 1 at E4. So E4 is 5.",
      set: [[22,5]] },
    // 10
    { hint: "Column E can not follow the rules with 2, 3, 4 or 5 at E6. So E6 is 1.",
      set: [[34,1]] },
    // 11
    { hint: "The gap between D6 and E6 (no dot) can not follow the rules with 2 at D6. So D6 is 3.",
      set: [[33,3]] },
    // 12
    { hint: "The dot between D2 and D3 can not follow the rules with 2 at D3. So D3 is 5.",
      set: [[15,5]] },
    // 13
    { hint: "Column D can not follow the rules with 1, 3, 4 or 5 at D5. So D5 is 2.",
      set: [[27,2]] },
    // 14
    { hint: "The gap between C5 and C6 (no dot) can not follow the rules with 2 at C6. So C6 is 5.",
      set: [[32,5]] },
    // 15
    { hint: "The dot between B6 and C6 can not follow the rules with 2 at B6. So B6 is 4.",
      set: [[31,4]] },
    // 16
    { hint: "Row 6 can not follow the rules with 1, 3, 4 or 5 at A6. So A6 is 2.",
      set: [[30,2]] },
    // 17
    { hint: "The dot between A3 and A4 can not follow the rules with 1 at A3. So A3 is 3.",
      set: [[12,3]] },
    // 18
    { hint: "The gap between A3 and B3 (no dot) can not follow the rules with 2 at B3. So B3 is 1.",
      set: [[13,1]] },
    // 19
    { hint: "Row 3 can not follow the rules with 1, 3, 4 or 5 at F3. So F3 is 2.",
      set: [[17,2]] },
    // 20
    { hint: "Row 5 can not follow the rules with 2 at B5. So B5 is 3.",
      set: [[25,3]] },
    // 21
    { hint: "Column B can not follow the rules with 1, 3, 4 or 5 at B4. So B4 is 2.",
      set: [[19,2]] },
    // 22
    { hint: "Row 5 can not follow the rules with 2 or 3 at C5. So C5 is 1.",
      set: [[26,1]] },
    // 23
    { hint: "Column C can not follow the rules with 1 or 5 at C2. So C2 is 2.",
      set: [[8,2]] },
    // 24
    { hint: "Column C can not follow the rules with 1, 2, 4 or 5 at C4. So C4 is 3.",
      set: [[20,3]] },
    // 25
    { hint: "The gap between F2 and F3 (no dot) can not follow the rules with 1 at F2. So F2 is 5.",
      set: [[11,5]] },
    // 26
    { hint: "Row 2 can not follow the rules with 4 or 5 at A2. So A2 is 1.",
      set: [[6,1]] },
    // 27
    { hint: "Row 4 can not follow the rules with 5 at A4. So A4 is 4.",
      set: [[18,4]] },
    // 28
    { hint: "Column A can not follow the rules with 1, 2, 3 or 4 at A5. So A5 is 5.",
      set: [[24,5]] },
    // 29
    { hint: "Row 4 can not follow the rules with 2, 3, 4 or 5 at F4. So F4 is 1.",
      set: [[23,1]] },
    // 30
    { hint: "Row 5 can not follow the rules with 1, 2, 3 or 5 at F5. So F5 is 4.",
      set: [[29,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

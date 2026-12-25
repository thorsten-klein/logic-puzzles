// Sukrokuro, board 08 (size 7, Special rule: sums run diagonally), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 8, {
  size: 7,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo3LCJnIjoiLiMuLi4uLi4uLi4uLiMuLi4uLiMuIy4uLi4uLi4uLiMuLi4uLi4uIy4uLi4jLi4uLiIsImRvdHMiOiIyMDMwMzAwMTAxMjEwMDEyMTMyMDIwMDAxMjIyMzAyMDAwMDMxMDIwMjIwMDAwMDAwIiwic3VtcyI6IjU6MTcsNzk6Myw4NTo5LDEyNzo5LDE1Njo3LDE3NjoxMyIsImQiOjF9fQ',
  steps: [
    // 1
    { hint: "The dot between E1 and F1 can not follow the rules with 1 or 2 at E1. So E1 is 3.",
      set: [[4,3]] },
    // 2
    { hint: "The sum 3 diagonally up and left of F3 can not follow the rules with 5 or 6 at D1. So D1 is 1.",
      set: [[3,1]] },
    // 3
    { hint: "The dot between C1 and D1 can not follow the rules with 4, 5 or 6 at C1. So C1 is 2.",
      set: [[2,2]] },
    // 4
    { hint: "The dot between E1 and F1 can not follow the rules with 5 or 6 at F1. So F1 is 4.",
      set: [[5,4]] },
    // 5
    { hint: "The gap between F1 and G1 (no dot) can not follow the rules with 5 at G1. So G1 is 6.",
      set: [[6,6]] },
    // 6
    { hint: "Row 1 can not follow the rules with 1, 2, 3, 4 or 6 at A1. So A1 is 5.",
      set: [[0,5]] },
    // 7
    { hint: "The dot between C2 and D2 can not follow the rules with 1 at C2. So C2 is 3.",
      set: [[9,3]] },
    // 8
    { hint: "The dot between A2 and B2 can not follow the rules with 1, 2, 4 or 6 at B2. So B2 is 5.",
      set: [[8,5]] },
    // 9
    { hint: "The dot between C2 and D2 can not follow the rules with 6 at D2. So D2 is 4.",
      set: [[10,4]] },
    // 10
    { hint: "The dot between A1 and A2 can not follow the rules with 1 or 2 at A2. So A2 is 6.",
      set: [[7,6]] },
    // 11
    { hint: "The dot between E1 and E2 can not follow the rules with 1 at E2. So E2 is 2.",
      set: [[11,2]] },
    // 12
    { hint: "Row 2 can not follow the rules with 2, 3, 4, 5 or 6 at F2. So F2 is 1.",
      set: [[12,1]] },
    // 13
    { hint: "The dot between C3 and D3 can not follow the rules with 1 or 5 at C3. So C3 is 6.",
      set: [[16,6]] },
    // 14
    { hint: "The dot between C3 and D3 can not follow the rules with 3 at D3. So D3 is 5.",
      set: [[17,5]] },
    // 15
    { hint: "The gap between E2 and E3 (no dot) can not follow the rules with 1 at E3. So E3 is 4.",
      set: [[18,4]] },
    // 16
    { hint: "The dot between D3 and D4 can not follow the rules with 2 or 3 at D4. So D4 is 6.",
      set: [[24,6]] },
    // 17
    { hint: "The dot between E3 and E4 can not follow the rules with 1 at E4. So E4 is 5.",
      set: [[25,5]] },
    // 18
    { hint: "The dot between E4 and E5 can not follow the rules with 1 at E5. So E5 is 6.",
      set: [[32,6]] },
    // 19
    { hint: "Column E can not follow the rules with 2, 3, 4, 5 or 6 at E7. So E7 is 1.",
      set: [[46,1]] },
    // 20
    { hint: "The gap between D7 and E7 (no dot) can not follow the rules with 2 at D7. So D7 is 3.",
      set: [[45,3]] },
    // 21
    { hint: "Column D can not follow the rules with 1, 3, 4, 5 or 6 at D6. So D6 is 2.",
      set: [[38,2]] },
    // 22
    { hint: "The dot between A6 and A7 can not follow the rules with 4 at A6. So A6 is 3.",
      set: [[35,3]] },
    // 23
    { hint: "The dot between A6 and B6 can not follow the rules with 1 or 6 at B6. So B6 is 4.",
      set: [[36,4]] },
    // 24
    { hint: "The dot between C5 and C6 can not follow the rules with 1 or 5 at C5. So C5 is 4.",
      set: [[30,4]] },
    // 25
    { hint: "Row 4 can not follow the rules with 5 at C4. So C4 is 1.",
      set: [[23,1]] },
    // 26
    { hint: "Column C can not follow the rules with 1, 2, 3, 4 or 6 at C6. So C6 is 5.",
      set: [[37,5]] },
    // 27
    { hint: "Column F can not follow the rules with 1 at F6. So F6 is 6.",
      set: [[40,6]] },
    // 28
    { hint: "Row 6 can not follow the rules with 2, 3, 4, 5 or 6 at G6. So G6 is 1.",
      set: [[41,1]] },
    // 29
    { hint: "The gap between B4 and C4 (no dot) can not follow the rules with 2 at B4. So B4 is 3.",
      set: [[22,3]] },
    // 30
    { hint: "Row 3 can not follow the rules with 1, 2, 4, 5 or 6 at G3. So G3 is 3.",
      set: [[20,3]] },
    // 31
    { hint: "Column F can not follow the rules with 4 at F4. So F4 is 2.",
      set: [[26,2]] },
    // 32
    { hint: "Row 4 can not follow the rules with 1, 2, 3, 5 or 6 at G4. So G4 is 4.",
      set: [[27,4]] },
    // 33
    { hint: "Row 7 can not follow the rules with 3 at F7. So F7 is 5.",
      set: [[47,5]] },
    // 34
    { hint: "Column F can not follow the rules with 5 at F5. So F5 is 3.",
      set: [[33,3]] },
    // 35
    { hint: "Row 5 can not follow the rules with 1, 2, 3, 4 or 6 at G5. So G5 is 5.",
      set: [[34,5]] },
    // 36
    { hint: "Column G can not follow the rules with 4 or 6 at G7. So G7 is 2.",
      set: [[48,2]] },
    // 37
    { hint: "Row 7 can not follow the rules with 1 or 2 at A7. So A7 is 4.",
      set: [[42,4]] },
    // 38
    { hint: "Row 7 can not follow the rules with 1 or 2 at B7. So B7 is 6.",
      set: [[43,6]] },
    // 39
    { hint: "The dot between B3 and B4 can not follow the rules with 1 at B3. So B3 is 2.",
      set: [[15,2]] },
    // 40
    { hint: "Column B can not follow the rules with 2, 3, 4, 5 or 6 at B5. So B5 is 1.",
      set: [[29,1]] },
    // 41
    { hint: "Row 3 can not follow the rules with 2 at A3. So A3 is 1.",
      set: [[14,1]] },
    // 42
    { hint: "Column A can not follow the rules with 1, 3, 4, 5 or 6 at A5. So A5 is 2.",
      set: [[28,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

// Sukrokuro, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo3LCJnIjoiLi4uLiMuLi4uIy4uLi4uLi4jLi4uIy4uLi4uLi4uLi4uLiMuLi4uLiMuLiMuLi4uLiIsImRvdHMiOiIwMTAyMDAwMDAwMDAyMDEwMDAzMTIwMDIwMDAwMDEwMDEwMDIxMDIyMDIwMDAwMDAwIiwic3VtcyI6IjE5OjE5LDQzOjksODY6MTgifX0',
  steps: [
    // 1
    { hint: "Column C can not follow the rules with 1, 3, 4, 5 or 6 at C1. So C1 is 2.",
      set: [[2,2]] },
    // 2
    { hint: "Row 7 can not follow the rules with 1, 2, 4, 5 or 6 at A7. So A7 is 3.",
      set: [[42,3]] },
    // 3
    { hint: "Suppose A2 is 5. Then:\n(7 steps before)\nThe gap between A1 and A2 (no dot) can not follow the rules with 6 at A1. So A1 is 1.\nThe dot between D1 and D2 can not follow the rules with 6 at D1. D1 is 4 or 5.\nThe gap between A2 and B2 (no dot) can not follow the rules with 4 or 6 at B2. B2 is 1 or 3.\nThe gap between A2 and A3 (no dot) can not follow the rules with 6 at A3. So A3 is 1.\nThe gap between B2 and B3 (no dot) can not follow the rules with 2 at B3. B3 is 4, 5 or 6.\nThe dot between F2 and F3 can not follow the rules with 6 at F3. F3 is 1, 2, 3, 4 or 5.\nNow the dot between A3 and B3 can not be filled by the rules.\nSo A2 is not 5.\nSuppose A2 is 6. Then:\n(10 steps before)\nThe dot between A3 and B3 can not follow the rules with 4, 5 or 6 at B3. So B3 is 2.\nThe gap between B3 and C3 (no dot) can not follow the rules with 1 or 3 at C3. C3 is 4, 5 or 6.\nThe gap between B3 and B4 (no dot) can not follow the rules with 1 or 3 at B4. B4 is 2, 4, 5 or 6.\nRow 1 can not follow the rules with 1 at B1. So B1 is 3.\nRow 1 can not follow the rules with 1 or 3 at F1. F1 is 4, 5 or 6.\nRow 1 can not follow the rules with 1 or 3 at G1. G1 is 4, 5 or 6.\nNow column A can not be filled by the rules.\nSo A2 is not 6.\nSo A2 is 1.",
      set: [[7,1]] },
    // 4
    { hint: "Suppose B1 is 3. Then:\n(59 steps before)\nRow 4 can not follow the rules with 2 or 4 at F4. F4 is 5 or 6.\nRow 4 can not follow the rules with 2 at G4. So G4 is 4.\nColumn E can not follow the rules with 4, 5 or 6 at E2. So E2 is 3.\nColumn F can not follow the rules with 2 at F2. F2 is 3, 4, 5 or 6.\nColumn G can not follow the rules with 3, 4, 5 or 6 at G2. So G2 is 2.\nColumn G can not follow the rules with 4 at G7. G7 is 5 or 6.\nNow the gap between G1 and G2 (no dot) can not be filled by the rules.\nSo B1 is not 3.\nSo B1 is 1.",
      set: [[1,1]] },
    // 5
    { hint: "Suppose B3 is 4. Then:\n(11 steps before)\nThe gap between B3 and B4 (no dot) can not follow the rules with 3 or 5 at B4. B4 is 2 or 6.\nColumn A can not follow the rules with 5 at A1. So A1 is 6.\nRow 2 can not follow the rules with 6 at D2. D2 is 3, 4 or 5.\nRow 2 can not follow the rules with 6 at E2. E2 is 2, 3, 4 or 5.\nRow 2 can not follow the rules with 6 at F2. F2 is 2, 3, 4 or 5.\nRow 2 can not follow the rules with 6 at G2. G2 is 2, 3, 4 or 5.\nNow column B can not be filled by the rules.\nSo B3 is not 4.\nSuppose C3 is 3. Then:\n(8 steps before)\nThe dot between E3 and F3 can not follow the rules with 4 at E3. E3 is 1 or 2.\nThe dot between E3 and F3 can not follow the rules with 4 at F3. F3 is 1 or 2.\nThe dot between E3 and E4 can not follow the rules with 4 or 5 at E4. E4 is 1, 2 or 3.\nThe dot between F3 and G3 can not follow the rules with 4 at G3. G3 is 1 or 2.\nThe dot between G3 and G4 can not follow the rules with 4 or 5 at G4. G4 is 1, 2 or 3.\nThe dot between B5 and C5 can not follow the rules with 2 at B5. B5 is 4, 5 or 6.\nNow row 3 can not be filled by the rules.\nSo C3 is not 3.\nSuppose C3 is 4. Then:\n(38 steps before)\nRow 6 can not follow the rules with 2 at A6. So A6 is 4.\nRow 6 can not follow the rules with 2, 3 or 4 at D6. D6 is 1, 5 or 6.\nRow 6 can not follow the rules with 2, 3 or 4 at E6. E6 is 1, 5 or 6.\nRow 6 can not follow the rules with 2, 3 or 4 at G6. G6 is 1, 5 or 6.\nColumn F can not follow the rules with 5 at F1. F1 is 3, 4 or 6.\nColumn F can not follow the rules with 5 at F7. F7 is 2, 4 or 6.\nNow the gap between B2 and B3 (no dot) can not be filled by the rules.\nSo C3 is not 4.\nSo C3 is 1.",
      set: [[16,1]] },
    // 6
    { hint: "Suppose A5 is 2. Then:\n(55 steps before)\nRow 4 can not follow the rules with 2 or 6 at G4. G4 is 1, 3 or 5.\nColumn D can not follow the rules with 6 at D1. D1 is 4 or 5.\nColumn D can not follow the rules with 3 or 6 at D2. D2 is 4 or 5.\nRow 5 can not follow the rules with 4 at E5. E5 is 3, 5 or 6.\nRow 5 can not follow the rules with 4 at F5. F5 is 3, 5 or 6.\nColumn E can not follow the rules with 3 at E4. So E4 is 1.\nNow row 6 can not be filled by the rules.\nSo A5 is not 2.\nSo A5 is 4.",
      set: [[28,4]] },
    // 7
    { hint: "The dot between A6 and A7 can not follow the rules with 6 at A6. So A6 is 2.",
      set: [[35,2]] },
    // 8
    { hint: "The sum 18 right of B7 can not follow the rules with 2, 4, 5 or 6 at F7. So F7 is 1.",
      set: [[47,1]] },
    // 9
    { hint: "The sum 18 right of B7 can not follow the rules with 4, 5 or 6 at D7. So D7 is 2.",
      set: [[45,2]] },
    // 10
    { hint: "Row 6 can not follow the rules with 3 at D6. So D6 is 1.",
      set: [[38,1]] },
    // 11
    { hint: "Column G can not follow the rules with 2, 3, 4, 5 or 6 at G4. So G4 is 1.",
      set: [[27,1]] },
    // 12
    { hint: "The dot between G3 and G4 can not follow the rules with 3, 4, 5 or 6 at G3. So G3 is 2.",
      set: [[20,2]] },
    // 13
    { hint: "The dot between F3 and G3 can not follow the rules with 4, 5 or 6 at F3. So F3 is 3.",
      set: [[19,3]] },
    // 14
    { hint: "The dot between E3 and F3 can not follow the rules with 5 or 6 at E3. So E3 is 4.",
      set: [[18,4]] },
    // 15
    { hint: "Row 1 can not follow the rules with 4, 5 or 6 at G1. So G1 is 3.",
      set: [[6,3]] },
    // 16
    { hint: "Row 1 can not follow the rules with 5 or 6 at D1. So D1 is 4.",
      set: [[3,4]] },
    // 17
    { hint: "Row 4 can not follow the rules with 3, 4, 5 or 6 at B4. So B4 is 2.",
      set: [[22,2]] },
    // 18
    { hint: "Column F can not follow the rules with 1 at F5. So F5 is 2.",
      set: [[33,2]] },
    // 19
    { hint: "Row 5 can not follow the rules with 2, 3, 4, 5 or 6 at E5. So E5 is 1.",
      set: [[32,1]] },
    // 20
    { hint: "The dot between F2 and F3 can not follow the rules with 5 or 6 at F2. So F2 is 4.",
      set: [[12,4]] },
    // 21
    { hint: "The gap between F1 and F2 (no dot) can not follow the rules with 5 at F1. So F1 is 6.",
      set: [[5,6]] },
    // 22
    { hint: "Row 1 can not follow the rules with 1, 2, 3, 4 or 6 at A1. So A1 is 5.",
      set: [[0,5]] },
    // 23
    { hint: "Column A can not follow the rules with 1, 2, 3, 4 or 5 at A3. So A3 is 6.",
      set: [[14,6]] },
    // 24
    { hint: "Row 3 can not follow the rules with 3, 4 or 6 at B3. So B3 is 5.",
      set: [[15,5]] },
    // 25
    { hint: "Column F can not follow the rules with 3, 4 or 6 at F4. So F4 is 5.",
      set: [[26,5]] },
    // 26
    { hint: "The gap between B2 and B3 (no dot) can not follow the rules with 6 at B2. So B2 is 3.",
      set: [[8,3]] },
    // 27
    { hint: "Row 5 can not follow the rules with 4 at B5. So B5 is 6.",
      set: [[29,6]] },
    // 28
    { hint: "Column B can not follow the rules with 1, 2, 3, 5 or 6 at B6. So B6 is 4.",
      set: [[36,4]] },
    // 29
    { hint: "Column G can not follow the rules with 5 or 6 at G7. So G7 is 4.",
      set: [[48,4]] },
    // 30
    { hint: "The dot between D1 and D2 can not follow the rules with 6 at D2. So D2 is 5.",
      set: [[10,5]] },
    // 31
    { hint: "Row 5 can not follow the rules with 3, 4 or 6 at C5. So C5 is 5.",
      set: [[30,5]] },
    // 32
    { hint: "Row 5 can not follow the rules with 6 at D5. So D5 is 3.",
      set: [[31,3]] },
    // 33
    { hint: "Column D can not follow the rules with 3 or 4 at D4. So D4 is 6.",
      set: [[24,6]] },
    // 34
    { hint: "Column E can not follow the rules with 4 at E4. So E4 is 3.",
      set: [[25,3]] },
    // 35
    { hint: "Row 4 can not follow the rules with 3 or 6 at C4. So C4 is 4.",
      set: [[23,4]] },
    // 36
    { hint: "Row 7 can not follow the rules with 3 at C7. So C7 is 6.",
      set: [[44,6]] },
    // 37
    { hint: "Column C can not follow the rules with 1, 2, 4, 5 or 6 at C6. So C6 is 3.",
      set: [[37,3]] },
    // 38
    { hint: "Row 7 can not follow the rules with 2 or 6 at E7. So E7 is 5.",
      set: [[46,5]] },
    // 39
    { hint: "Row 6 can not follow the rules with 2 at E6. So E6 is 6.",
      set: [[39,6]] },
    // 40
    { hint: "Column E can not follow the rules with 6 at E2. So E2 is 2.",
      set: [[11,2]] },
    // 41
    { hint: "Row 2 can not follow the rules with 1, 2, 3, 4 or 5 at G2. So G2 is 6.",
      set: [[13,6]] },
    // 42
    { hint: "Row 6 can not follow the rules with 1, 2, 3, 4 or 6 at G6. So G6 is 5.",
      set: [[41,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

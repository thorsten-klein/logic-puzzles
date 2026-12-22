// Sukrokuro, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo4LCJnIjoiIy4uLi4uLi4uLi4uLi4jLi4uLi4uIy4uLi4uLiMuLi4uIy4uLi4uLi4uLiMuLi4uLi4jLi4uLi4uLi4uLi4uIyIsImRvdHMiOiIwMDIxMDAwMjEyMDAxMDAwMDMyMDAwMDAzMDMyMDAxMDAwMTAxMDEwMDAwMDAyMDAwMjAyMDAwMDAwMTAwMTAwIiwic3VtcyI6IjI5OjI2LDQzOjE2In19',
  steps: [
    // 1
    { hint: "Column G can not follow the rules with 1, 3, 4, 5, 6 or 7 at G1. So G1 is 2.",
      set: [[6,2]] },
    // 2
    { hint: "Suppose F1 is 5. Then:\n(59 steps before)\nColumn B can not follow the rules with 5 at B7. B7 is 1, 2, 3, 4 or 6.\nColumn B can not follow the rules with 5 at B8. B8 is 1, 2, 3, 4 or 6.\nColumn C can not follow the rules with 2 at C3. C3 is 4, 5, 6 or 7.\nColumn C can not follow the rules with 2 at C5. C5 is 3, 4, 5, 6 or 7.\nColumn C can not follow the rules with 2 at C6. C6 is 3, 4, 5, 6 or 7.\nColumn C can not follow the rules with 2 at C8. C8 is 3, 4, 5, 6 or 7.\nNow column D can not be filled by the rules.\nSo F1 is not 5.\nSo F1 is 7.",
      set: [[5,7]] },
    // 3
    { hint: "Column F can not follow the rules with 1, 2, 3 or 4 at F2. So F2 is 5.",
      set: [[13,5]] },
    // 4
    { hint: "Suppose E2 is 4. Then:\n(7 steps before)\nColumn E can not follow the rules with 3 or 4 at E5. E5 is 1, 2, 5 or 7.\nColumn E can not follow the rules with 3 or 4 at E6. E6 is 1, 2, 5, 6 or 7.\nColumn E can not follow the rules with 3 or 4 at E7. E7 is 1, 2, 5, 6 or 7.\nColumn E can not follow the rules with 3 or 4 at E8. E8 is 1, 2, 5, 6 or 7.\nThe dot between D1 and E1 can not follow the rules with 3 or 5 at D1. So D1 is 4.\nThe gap between D1 and D2 (no dot) can not follow the rules with 3 at D2. D2 is 1, 2, 6 or 7.\nNow the gap between E1 and E2 (no dot) can not be filled by the rules.\nSo E2 is not 4.\nSo E2 is 6.",
      set: [[12,6]] },
    // 5
    { hint: "Suppose D1 is 3. Then:\n(41 steps before)\nRow 1 can not follow the rules with 5 or 6 at B1. So B1 is 1.\nColumn B can not follow the rules with 1 at B3. B3 is 2, 3 or 4.\nColumn B can not follow the rules with 1 at B4. B4 is 2, 3, 4 or 5.\nColumn B can not follow the rules with 1 at B6. B6 is 2, 3, 4, 5, 6 or 7.\nColumn B can not follow the rules with 1 at B7. B7 is 2, 3, 4, 5, 6 or 7.\nColumn B can not follow the rules with 1 at B8. B8 is 2, 3, 4, 5, 6 or 7.\nNow column D can not be filled by the rules.\nSo D1 is not 3.\nSuppose D1 is 5. Then:\n(67 steps before)\nColumn C can not follow the rules with 2, 4 or 6 at C8. C8 is 1, 3, 5 or 7.\nColumn D can not follow the rules with 1 at D3. D3 is 2, 3, 4, 6 or 7.\nColumn D can not follow the rules with 1 at D5. D5 is 3 or 7.\nColumn D can not follow the rules with 1 at D7. D7 is 2, 3, 4, 6 or 7.\nColumn D can not follow the rules with 1 at D8. D8 is 2, 3, 4, 6 or 7.\nThe gap between B1 and B2 (no dot) can not follow the rules with 3 at B1. So B1 is 1.\nNow the gap between C2 and D2 (no dot) can not be filled by the rules.\nSo D1 is not 5.\nSo D1 is 4.",
      set: [[3,4]] },
    // 6
    { hint: "The gap between E1 and E2 (no dot) can not follow the rules with 5 at E1. So E1 is 3.",
      set: [[4,3]] },
    // 7
    { hint: "Suppose C1 is 1. Then:\n(14 steps before)\nThe dot between C3 and C4 can not follow the rules with 2, 4 or 6 at C4. C4 is 3, 5 or 7.\nThe dot between A4 and B4 can not follow the rules with 2, 4 or 6 at A4. A4 is 1, 3, 5 or 7.\nThe dot between A4 and A5 can not follow the rules with 1, 3, 5 or 7 at A5. A5 is 2, 4 or 6.\nThe dot between C4 and D4 can not follow the rules with 1, 3, 5 or 7 at D4. D4 is 2 or 6.\nThe dot between C4 and C5 can not follow the rules with 3, 5 or 7 at C5. C5 is 2, 4 or 6.\nThe dot between D4 and D5 can not follow the rules with 2 or 6 at D5. D5 is 1, 3, 5 or 7.\nNow row 2 can not be filled by the rules.\nSo C1 is not 1.\nRow 1 can not follow the rules with 5 or 6 at B1. So B1 is 1.",
      set: [[1,1]] },
    // 8
    { hint: "The gap between C1 and D1 (no dot) can not follow the rules with 5 at C1. So C1 is 6.",
      set: [[2,6]] },
    // 9
    { hint: "Row 1 can not follow the rules with 1, 2, 3, 4, 6 or 7 at H1. So H1 is 5.",
      set: [[7,5]] },
    // 10
    { hint: "The dot between C1 and C2 can not follow the rules with 1, 2, 3 or 4 at C2. So C2 is 7.",
      set: [[10,7]] },
    // 11
    { hint: "The dot between H1 and H2 can not follow the rules with 1, 2 or 3 at H2. So H2 is 4.",
      set: [[15,4]] },
    // 12
    { hint: "The gap between B1 and B2 (no dot) can not follow the rules with 2 at B2. So B2 is 3.",
      set: [[9,3]] },
    // 13
    { hint: "The dot between A2 and B2 can not follow the rules with 1 at A2. So A2 is 2.",
      set: [[8,2]] },
    // 14
    { hint: "Row 2 can not follow the rules with 2, 3, 4, 5, 6 or 7 at D2. So D2 is 1.",
      set: [[11,1]] },
    // 15
    { hint: "The dot between B3 and B4 can not follow the rules with 2 at B3. So B3 is 4.",
      set: [[17,4]] },
    // 16
    { hint: "The dot between B3 and B4 can not follow the rules with 2, 6 or 7 at B4. So B4 is 5.",
      set: [[25,5]] },
    // 17
    { hint: "The gap between B4 and C4 (no dot) can not follow the rules with 4 at C4. So C4 is 2.",
      set: [[26,2]] },
    // 18
    { hint: "The dot between C3 and C4 can not follow the rules with 5 at C3. So C3 is 3.",
      set: [[18,3]] },
    // 19
    { hint: "The dot between C4 and D4 can not follow the rules with 6 or 7 at D4. So D4 is 3.",
      set: [[27,3]] },
    // 20
    { hint: "The dot between C4 and C5 can not follow the rules with 4 or 5 at C5. So C5 is 1.",
      set: [[34,1]] },
    // 21
    { hint: "The dot between D4 and D5 can not follow the rules with 5, 6 or 7 at D5. So D5 is 2.",
      set: [[35,2]] },
    // 22
    { hint: "Column B can not follow the rules with 6 or 7 at B6. So B6 is 2.",
      set: [[41,2]] },
    // 23
    { hint: "Row 4 can not follow the rules with 6 at A4. So A4 is 4.",
      set: [[24,4]] },
    // 24
    { hint: "Row 4 can not follow the rules with 6 at F4. So F4 is 1.",
      set: [[29,1]] },
    // 25
    { hint: "Suppose A3 is 7. Then:\n(32 steps before)\nThe dot between E5 and F5 can not follow the rules with 4 at E5. E5 is 5 or 7.\nThe gap between F5 and G5 (no dot) can not follow the rules with 5 at G5. G5 is 4, 6 or 7.\nThe gap between F5 and F6 (no dot) can not follow the rules with 4 at F5. So F5 is 6.\nThe gap between F7 and G7 (no dot) can not follow the rules with 3 at G7. G7 is 1, 4 or 5.\nThe dot between F8 and G8 can not follow the rules with 4 at G8. G8 is 1 or 3.\nThe sum 26 below G2 can not follow the rules with 1 at G8. So G8 is 3.\nNow column A can not be filled by the rules.\nSo A3 is not 7.\nSo A3 is 6.",
      set: [[16,6]] },
    // 26
    { hint: "Suppose D3 is 5. Then:\n(49 steps before)\nThe sum 16 below F3 can not follow the rules with 2 at F8. So F8 is 4.\nColumn A can not follow the rules with 1 at A7. So A7 is 3.\nRow 3 can not follow the rules with 7 at H3. H3 is 1 or 2.\nRow 4 can not follow the rules with 6 at H4. So H4 is 7.\nColumn E can not follow the rules with 2 at E8. So E8 is 4.\nRow 6 can not follow the rules with 1 at H6. So H6 is 6.\nNow row 7 can not be filled by the rules.\nSo D3 is not 5.\nSo D3 is 7.",
      set: [[19,7]] },
    // 27
    { hint: "Row 3 can not follow the rules with 1 at G3. So G3 is 5.",
      set: [[22,5]] },
    // 28
    { hint: "The gap between G3 and G4 (no dot) can not follow the rules with 6 at G4. So G4 is 7.",
      set: [[30,7]] },
    // 29
    { hint: "Row 4 can not follow the rules with 1, 2, 3, 4, 5 or 7 at H4. So H4 is 6.",
      set: [[31,6]] },
    // 30
    { hint: "The gap between H4 and H5 (no dot) can not follow the rules with 7 at H5. So H5 is 3.",
      set: [[39,3]] },
    // 31
    { hint: "The dot between A4 and A5 can not follow the rules with 7 at A5. So A5 is 5.",
      set: [[32,5]] },
    // 32
    { hint: "The gap between G4 and G5 (no dot) can not follow the rules with 6 at G5. So G5 is 4.",
      set: [[38,4]] },
    // 33
    { hint: "Column E can not follow the rules with 6 at E5. So E5 is 7.",
      set: [[36,7]] },
    // 34
    { hint: "Row 5 can not follow the rules with 1, 2, 3, 4, 5 or 7 at F5. So F5 is 6.",
      set: [[37,6]] },
    // 35
    { hint: "The gap between A6 and B6 (no dot) can not follow the rules with 1 or 3 at A6. So A6 is 7.",
      set: [[40,7]] },
    // 36
    { hint: "Row 8 can not follow the rules with 6 at B8. So B8 is 7.",
      set: [[57,7]] },
    // 37
    { hint: "Column B can not follow the rules with 1, 2, 3, 4, 5 or 7 at B7. So B7 is 6.",
      set: [[49,6]] },
    // 38
    { hint: "Row 7 can not follow the rules with 6 at D7. So D7 is 5.",
      set: [[51,5]] },
    // 39
    { hint: "Column D can not follow the rules with 1, 2, 3, 4, 5 or 7 at D8. So D8 is 6.",
      set: [[59,6]] },
    // 40
    { hint: "Column H can not follow the rules with 1 at H3. So H3 is 2.",
      set: [[23,2]] },
    // 41
    { hint: "Row 3 can not follow the rules with 2, 3, 4, 5, 6 or 7 at E3. So E3 is 1.",
      set: [[20,1]] },
    // 42
    { hint: "Column F can not follow the rules with 1 or 6 at F6. So F6 is 3.",
      set: [[45,3]] },
    // 43
    { hint: "Column H can not follow the rules with 6 at H6. So H6 is 1.",
      set: [[47,1]] },
    // 44
    { hint: "Row 6 can not follow the rules with 1, 2, 3, 4, 5 or 7 at G6. So G6 is 6.",
      set: [[46,6]] },
    // 45
    { hint: "Column H can not follow the rules with 1 or 3 at H7. So H7 is 7.",
      set: [[55,7]] },
    // 46
    { hint: "The gap between E6 and F6 (no dot) can not follow the rules with 4 at E6. So E6 is 5.",
      set: [[44,5]] },
    // 47
    { hint: "Row 6 can not follow the rules with 5 at C6. So C6 is 4.",
      set: [[42,4]] },
    // 48
    { hint: "Column C can not follow the rules with 1, 2, 3, 4, 6 or 7 at C8. So C8 is 5.",
      set: [[58,5]] },
    // 49
    { hint: "The gap between E6 and E7 (no dot) can not follow the rules with 4 at E7. So E7 is 2.",
      set: [[52,2]] },
    // 50
    { hint: "Column E can not follow the rules with 1, 2, 3, 5, 6 or 7 at E8. So E8 is 4.",
      set: [[60,4]] },
    // 51
    { hint: "Row 7 can not follow the rules with 2 at F7. So F7 is 4.",
      set: [[53,4]] },
    // 52
    { hint: "Column F can not follow the rules with 1, 3, 4, 5, 6 or 7 at F8. So F8 is 2.",
      set: [[61,2]] },
    // 53
    { hint: "The gap between F7 and G7 (no dot) can not follow the rules with 3 at G7. So G7 is 1.",
      set: [[54,1]] },
    // 54
    { hint: "Row 7 can not follow the rules with 1 at A7. So A7 is 3.",
      set: [[48,3]] },
    // 55
    { hint: "Column A can not follow the rules with 2, 3, 4, 5, 6 or 7 at A8. So A8 is 1.",
      set: [[56,1]] },
    // 56
    { hint: "Column G can not follow the rules with 1, 2, 4, 5, 6 or 7 at G8. So G8 is 3.",
      set: [[62,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

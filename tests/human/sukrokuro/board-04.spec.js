// Sukrokuro, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo3LCJnIjoiLi4uLi4jLi4uIy4uLi4uLi4uIy4uLi4uLi4uIy4jLi4uLi4jLi4uLi4uLi4uIy4uLiIsImRvdHMiOiIwMTAyMDAwMDAwMTEwMDAxMDIwMzAwMTIwMzAwMDAwMzIxMjAyMjEwMDAxMDAwMDEwIiwic3VtcyI6IjE5OjE2In19',
  steps: [
    // 1
    { hint: "Column C can not follow the rules with 1, 2, 3, 4 or 6 at C1. So C1 is 5.",
      set: [[2,5]] },
    // 2
    { hint: "The sum 16 below C2 can not follow the rules with 1, 2, 3 or 4 at C3. So C3 is 6.",
      set: [[16,6]] },
    // 3
    { hint: "The dot between B3 and C3 can not follow the rules with 1, 2, 3 or 4 at B3. So B3 is 5.",
      set: [[15,5]] },
    // 4
    { hint: "Column B can not follow the rules with 4 at B1. So B1 is 6.",
      set: [[1,6]] },
    // 5
    { hint: "Suppose D1 is 1. Then:\n(39 steps before)\nThe gap between F2 and G2 (no dot) can not follow the rules with 5 at G2. So G2 is 6.\nThe gap between A3 and A4 (no dot) can not follow the rules with 3 at A3. A3 is 1 or 2.\nThe dot between F3 and F4 can not follow the rules with 5 at F4. F4 is 1, 2 or 3.\nThe gap between A4 and B4 (no dot) can not follow the rules with 3 at B4. B4 is 1 or 2.\nThe gap between A4 and A5 (no dot) can not follow the rules with 3 or 5 at A5. A5 is 1, 2, 4 or 6.\nThe gap between D4 and E4 (no dot) can not follow the rules with 5 at D4. So D4 is 3.\nNow the dot between E4 and F4 can not be filled by the rules.\nSo D1 is not 1.\nSuppose D1 is 2. Then:\n(33 steps before)\nThe dot between E4 and F4 can not follow the rules with 3 at F4. F4 is 2, 4 or 5.\nThe dot between E4 and E5 can not follow the rules with 1 or 3 at E4. E4 is 5 or 6.\nThe dot between E4 and E5 can not follow the rules with 3 at E5. E5 is 5 or 6.\nThe dot between D5 and E5 can not follow the rules with 3 at D5. D5 is 4, 5 or 6.\nThe dot between E5 and E6 can not follow the rules with 3 at E6. E6 is 5 or 6.\nThe dot between D6 and E6 can not follow the rules with 3 at D6. D6 is 4, 5 or 6.\nNow row 2 can not be filled by the rules.\nSo D1 is not 2.\nSo D1 is 3.",
      set: [[3,3]] },
    // 6
    { hint: "The gap between D1 and E1 (no dot) can not follow the rules with 2 or 4 at E1. So E1 is 1.",
      set: [[4,1]] },
    // 7
    { hint: "Suppose D2 is 2. Then:\n(30 steps before)\nRow 2 can not follow the rules with 3 at B2. So B2 is 1.\nRow 2 can not follow the rules with 1 or 4 at G2. So G2 is 6.\nColumn B can not follow the rules with 1 at B4. B4 is 2 or 3.\nColumn B can not follow the rules with 1 at B6. B6 is 2, 3 or 4.\nColumn B can not follow the rules with 1 at B7. B7 is 2, 3 or 4.\nRow 3 can not follow the rules with 4 at F3. F3 is 1 or 2.\nNow row 4 can not be filled by the rules.\nSo D2 is not 2.\nSo D2 is 4.",
      set: [[10,4]] },
    // 8
    { hint: "Column E can not follow the rules with 3, 4, 5 or 6 at E7. So E7 is 2.",
      set: [[46,2]] },
    // 9
    { hint: "Row 7 can not follow the rules with 3 or 4 at C7. So C7 is 1.",
      set: [[44,1]] },
    // 10
    { hint: "The dot between C6 and C7 can not follow the rules with 3 or 4 at C6. So C6 is 2.",
      set: [[37,2]] },
    // 11
    { hint: "The gap between C5 and C6 (no dot) can not follow the rules with 3 at C5. So C5 is 4.",
      set: [[30,4]] },
    // 12
    { hint: "Column C can not follow the rules with 1, 2, 4, 5 or 6 at C4. So C4 is 3.",
      set: [[23,3]] },
    // 13
    { hint: "The dot between B4 and C4 can not follow the rules with 1 at B4. So B4 is 2.",
      set: [[22,2]] },
    // 14
    { hint: "The dot between D3 and D4 can not follow the rules with 1 at D3. So D3 is 2.",
      set: [[17,2]] },
    // 15
    { hint: "The dot between D3 and D4 can not follow the rules with 5 or 6 at D4. So D4 is 1.",
      set: [[24,1]] },
    // 16
    { hint: "The gap between C5 and D5 (no dot) can not follow the rules with 5 at D5. So D5 is 6.",
      set: [[31,6]] },
    // 17
    { hint: "Column D can not follow the rules with 1, 2, 3, 4 or 6 at D6. So D6 is 5.",
      set: [[38,5]] },
    // 18
    { hint: "The dot between D5 and E5 can not follow the rules with 3 at E5. So E5 is 5.",
      set: [[32,5]] },
    // 19
    { hint: "The dot between D2 and E2 can not follow the rules with 6 at E2. So E2 is 3.",
      set: [[11,3]] },
    // 20
    { hint: "Column B can not follow the rules with 2, 5 or 6 at B2. So B2 is 1.",
      set: [[8,1]] },
    // 21
    { hint: "The dot between E2 and F2 can not follow the rules with 5 or 6 at F2. So F2 is 2.",
      set: [[12,2]] },
    // 22
    { hint: "The gap between F2 and F3 (no dot) can not follow the rules with 1 or 3 at F3. So F3 is 4.",
      set: [[19,4]] },
    // 23
    { hint: "The dot between F3 and G3 can not follow the rules with 1 at G3. So G3 is 3.",
      set: [[20,3]] },
    // 24
    { hint: "Row 3 can not follow the rules with 2, 3, 4, 5 or 6 at A3. So A3 is 1.",
      set: [[14,1]] },
    // 25
    { hint: "The dot between F3 and F4 can not follow the rules with 6 at F4. So F4 is 5.",
      set: [[26,5]] },
    // 26
    { hint: "The dot between F5 and G5 can not follow the rules with 1 at G5. So G5 is 2.",
      set: [[34,2]] },
    // 27
    { hint: "Row 5 can not follow the rules with 2, 4, 5 or 6 at A5. So A5 is 3.",
      set: [[28,3]] },
    // 28
    { hint: "Row 5 can not follow the rules with 2, 3, 4, 5 or 6 at F5. So F5 is 1.",
      set: [[33,1]] },
    // 29
    { hint: "Column G can not follow the rules with 2 at G1. So G1 is 4.",
      set: [[6,4]] },
    // 30
    { hint: "Row 1 can not follow the rules with 1, 3, 4, 5 or 6 at A1. So A1 is 2.",
      set: [[0,2]] },
    // 31
    { hint: "Column G can not follow the rules with 3, 4 or 6 at G6. So G6 is 1.",
      set: [[41,1]] },
    // 32
    { hint: "The gap between G1 and G2 (no dot) can not follow the rules with 5 at G2. So G2 is 6.",
      set: [[13,6]] },
    // 33
    { hint: "Row 2 can not follow the rules with 4 or 6 at A2. So A2 is 5.",
      set: [[7,5]] },
    // 34
    { hint: "Row 7 can not follow the rules with 1, 2, 3, 4 or 6 at G7. So G7 is 5.",
      set: [[48,5]] },
    // 35
    { hint: "The gap between A4 and A5 (no dot) can not follow the rules with 4 at A4. So A4 is 6.",
      set: [[21,6]] },
    // 36
    { hint: "Column A can not follow the rules with 1, 2, 3, 5 or 6 at A7. So A7 is 4.",
      set: [[42,4]] },
    // 37
    { hint: "Row 4 can not follow the rules with 1, 2, 3, 5 or 6 at E4. So E4 is 4.",
      set: [[25,4]] },
    // 38
    { hint: "Column E can not follow the rules with 1, 2, 3, 4 or 5 at E6. So E6 is 6.",
      set: [[39,6]] },
    // 39
    { hint: "Column F can not follow the rules with 4 at F6. So F6 is 3.",
      set: [[40,3]] },
    // 40
    { hint: "Row 6 can not follow the rules with 3 at B6. So B6 is 4.",
      set: [[36,4]] },
    // 41
    { hint: "Column B can not follow the rules with 1, 2, 4, 5 or 6 at B7. So B7 is 3.",
      set: [[43,3]] },
    // 42
    { hint: "Column F can not follow the rules with 1, 2, 3, 4 or 5 at F7. So F7 is 6.",
      set: [[47,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

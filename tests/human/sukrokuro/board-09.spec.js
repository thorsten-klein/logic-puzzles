// Sukrokuro, board 09 (size 8, Special rule: sums run diagonally), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukrokuro', 9, {
  size: 8,
  direct: true,
  id: 'eyJ2IjoxLCJnIjoic3Vrcm9rdXJvIiwiZCI6eyJTIjo4LCJnIjoiLi4uIy4uLi4uLi4uIy4uLi4uLjcuLi4jIy4uLi4uLi4uLi4uLi4jLi4jLi4uLi4uLi4uLi4jLi4uLiMuLi4uLiIsImRvdHMiOiIwMDAwMDMzMjIwMjAwMTIwMTExMDAzMDAwMDAwMjAwMDIxMjMwMDAwMDAwMDAwMDAwMTAyMDAwMDEwMDAwMTAwIiwic3VtcyI6IjE0OjEyLDUwOjIxLDk0OjE4LDk2OjEyLDE1NTo4LDE2NTo5LDIxNToyMSwyMzU6MTEiLCJkIjoxfX0',
  steps: [
    // 1
    { hint: "The dot between C3 and D3 can not follow the rules with 1, 2, 3, 4 or 5 at C3. So C3 is 6.",
      set: [[18,6]] },
    // 2
    { hint: "The dot between B3 and C3 can not follow the rules with 1, 2, 3 or 4 at B3. So B3 is 5.",
      set: [[17,5]] },
    // 3
    { hint: "The dot between A3 and B3 can not follow the rules with 1, 2 or 3 at A3. So A3 is 4.",
      set: [[16,4]] },
    // 4
    { hint: "The sum 12 diagonally down and left of D1 can not follow the rules with 5 at C2. So C2 is 7.",
      set: [[10,7]] },
    // 5
    { hint: "The dot between A5 and A6 can not follow the rules with 1, 2, 3, 5 or 7 at A5. So A5 is 6.",
      set: [[32,6]] },
    // 6
    { hint: "The sum 21 diagonally down and left of E2 can not follow the rules with 5 at A6. So A6 is 7.",
      set: [[40,7]] },
    // 7
    { hint: "The sum 11 diagonally up and left of C8 can not follow the rules with 1, 2, 3 or 6 at B7. So B7 is 4.",
      set: [[49,4]] },
    // 8
    { hint: "The sum 21 diagonally down and left of E2 can not follow the rules with 1, 2 or 3 at C4. So C4 is 4.",
      set: [[26,4]] },
    // 9
    { hint: "The sum 21 diagonally down and left of E2 can not follow the rules with 1 or 2 at B5. So B5 is 3.",
      set: [[33,3]] },
    // 10
    { hint: "The dot between B5 and C5 can not follow the rules with 1 at C5. So C5 is 2.",
      set: [[34,2]] },
    // 11
    { hint: "Row 2 can not follow the rules with 1, 2, 3, 4 or 5 at H2. So H2 is 6.",
      set: [[15,6]] },
    // 12
    { hint: "The dot between G1 and G2 can not follow the rules with 6 at G1. So G1 is 4.",
      set: [[6,4]] },
    // 13
    { hint: "The dot between H1 and H2 can not follow the rules with 3 at H1. So H1 is 5.",
      set: [[7,5]] },
    // 14
    { hint: "The dot between F1 and G1 can not follow the rules with 1, 2, 6 or 7 at F1. So F1 is 3.",
      set: [[5,3]] },
    // 15
    { hint: "Column C can not follow the rules with 2, 6 or 7 at C1. So C1 is 1.",
      set: [[2,1]] },
    // 16
    { hint: "Column A can not follow the rules with 6 or 7 at A1. So A1 is 2.",
      set: [[0,2]] },
    // 17
    { hint: "The gap between A1 and A2 (no dot) can not follow the rules with 1 or 3 at A2. So A2 is 5.",
      set: [[8,5]] },
    // 18
    { hint: "The dot between G1 and G2 can not follow the rules with 1 or 2 at G2. So G2 is 3.",
      set: [[14,3]] },
    // 19
    { hint: "The dot between G2 and G3 can not follow the rules with 1 at G3. So G3 is 2.",
      set: [[22,2]] },
    // 20
    { hint: "Column F can not follow the rules with 3 at F3. So F3 is 1.",
      set: [[21,1]] },
    // 21
    { hint: "Row 3 can not follow the rules with 1, 2, 4, 5, 6 or 7 at E3. So E3 is 3.",
      set: [[20,3]] },
    // 22
    { hint: "The gap between F2 and F3 (no dot) can not follow the rules with 2 at F2. So F2 is 4.",
      set: [[13,4]] },
    // 23
    { hint: "The dot between F3 and F4 can not follow the rules with 5, 6 or 7 at F4. So F4 is 2.",
      set: [[29,2]] },
    // 24
    { hint: "The gap between C4 and D4 (no dot) can not follow the rules with 3 or 5 at D4. So D4 is 1.",
      set: [[27,1]] },
    // 25
    { hint: "Column D can not follow the rules with 1 at D2. So D2 is 2.",
      set: [[11,2]] },
    // 26
    { hint: "Row 2 can not follow the rules with 2, 3, 4, 5, 6 or 7 at B2. So B2 is 1.",
      set: [[9,1]] },
    // 27
    { hint: "The gap between B3 and B4 (no dot) can not follow the rules with 6 at B4. So B4 is 7.",
      set: [[25,7]] },
    // 28
    { hint: "Column B can not follow the rules with 7 at B1. So B1 is 6.",
      set: [[1,6]] },
    // 29
    { hint: "Row 1 can not follow the rules with 1, 2, 3, 4, 5 or 6 at E1. So E1 is 7.",
      set: [[4,7]] },
    // 30
    { hint: "Column B can not follow the rules with 1, 3, 4, 5, 6 or 7 at B8. So B8 is 2.",
      set: [[57,2]] },
    // 31
    { hint: "Column H can not follow the rules with 5 or 6 at H4. So H4 is 3.",
      set: [[31,3]] },
    // 32
    { hint: "The dot between C5 and C6 can not follow the rules with 5 at C6. So C6 is 3.",
      set: [[42,3]] },
    // 33
    { hint: "Column C can not follow the rules with 1, 2, 3, 4, 6 or 7 at C7. So C7 is 5.",
      set: [[50,5]] },
    // 34
    { hint: "The gap between F5 and F6 (no dot) can not follow the rules with 6 at F6. So F6 is 5.",
      set: [[45,5]] },
    // 35
    { hint: "Column F can not follow the rules with 1, 4 or 5 at F5. So F5 is 7.",
      set: [[37,7]] },
    // 36
    { hint: "Column F can not follow the rules with 1, 2, 3, 4, 5 or 7 at F8. So F8 is 6.",
      set: [[61,6]] },
    // 37
    { hint: "The gap between H4 and H5 (no dot) can not follow the rules with 4 at H5. So H5 is 1.",
      set: [[39,1]] },
    // 38
    { hint: "The dot between D5 and D6 can not follow the rules with 4 at D5. So D5 is 5.",
      set: [[35,5]] },
    // 39
    { hint: "Row 5 can not follow the rules with 1, 2, 3, 5, 6 or 7 at E5. So E5 is 4.",
      set: [[36,4]] },
    // 40
    { hint: "The dot between E4 and E5 can not follow the rules with 6 at E4. So E4 is 5.",
      set: [[28,5]] },
    // 41
    { hint: "Row 4 can not follow the rules with 1, 2, 3, 4, 5 or 7 at G4. So G4 is 6.",
      set: [[30,6]] },
    // 42
    { hint: "Column G can not follow the rules with 2, 4 or 6 at G6. So G6 is 1.",
      set: [[46,1]] },
    // 43
    { hint: "Column G can not follow the rules with 1, 2, 3 or 6 at G7. So G7 is 7.",
      set: [[54,7]] },
    // 44
    { hint: "Column G can not follow the rules with 1, 2, 3, 4, 6 or 7 at G8. So G8 is 5.",
      set: [[62,5]] },
    // 45
    { hint: "Row 8 can not follow the rules with 1 at A8. So A8 is 3.",
      set: [[56,3]] },
    // 46
    { hint: "Column A can not follow the rules with 2, 3, 4, 5, 6 or 7 at A7. So A7 is 1.",
      set: [[48,1]] },
    // 47
    { hint: "Row 8 can not follow the rules with 3 or 6 at D8. So D8 is 4.",
      set: [[59,4]] },
    // 48
    { hint: "Row 6 can not follow the rules with 3 at D6. So D6 is 6.",
      set: [[43,6]] },
    // 49
    { hint: "Column D can not follow the rules with 1, 2, 4, 5, 6 or 7 at D7. So D7 is 3.",
      set: [[51,3]] },
    // 50
    { hint: "Row 6 can not follow the rules with 1 or 6 at E6. So E6 is 2.",
      set: [[44,2]] },
    // 51
    { hint: "Row 6 can not follow the rules with 1, 2, 3, 5, 6 or 7 at H6. So H6 is 4.",
      set: [[47,4]] },
    // 52
    { hint: "Row 7 can not follow the rules with 1 at E7. So E7 is 6.",
      set: [[52,6]] },
    // 53
    { hint: "Column E can not follow the rules with 2, 3, 4, 5, 6 or 7 at E8. So E8 is 1.",
      set: [[60,1]] },
    // 54
    { hint: "Row 7 can not follow the rules with 1, 3, 4, 5, 6 or 7 at H7. So H7 is 2.",
      set: [[55,2]] },
    // 55
    { hint: "Row 8 can not follow the rules with 1, 2, 3, 4, 5 or 6 at H8. So H8 is 7.",
      set: [[63,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

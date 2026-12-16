// Tenner Grid, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjUsInMiOiIxNywzNywyMSwxOCwyNSwyMiwxOSwxMSwzMSwyNCIsImciOiIzNTE2Ljk0MC4uNjcuLi4xLi4uNTA4NC4uNTMuLi4uLi4uOC4uLjQuLi4uNS4xLjYuMiJ9fQ',
  steps: [
    // 1
    { hint: "Column B (sum 37) can not follow the rules with 0, 1, 2, 3, 5, 6 or 7 at B4. So B4 is 9.",
      set: [[31,10]] },
    // 2
    { hint: "Column B (sum 37) can not follow the rules with 0, 3, 4, 7 or 9 at B5. So B5 is 8.",
      set: [[41,9]] },
    // 3
    { hint: "Column F (sum 22) can not follow the rules with 0, 1, 2, 3, 5 or 7 at F4. So F4 is 6.",
      set: [[35,7]] },
    // 4
    { hint: "The touching cells H2 and G3 can not follow the rules with 3 at H2. So H2 is 2.",
      set: [[17,3]] },
    // 5
    { hint: "Column H (sum 11) can not follow the rules with 2, 6, 7 or 9 at H3. So H3 is 1.",
      set: [[27,2]] },
    // 6
    { hint: "Column H (sum 11) can not follow the rules with 0, 1, 3, 5 or 7 at H4. So H4 is 2.",
      set: [[37,3]] },
    // 7
    { hint: "The touching cells H1 and G2 can not follow the rules with 0 at G2. So G2 is 8.",
      set: [[16,9]] },
    // 8
    { hint: "The touching cells D2 and C3 can not follow the rules with 4 at D2. So D2 is 0.",
      set: [[13,1]] },
    // 9
    { hint: "Column C (sum 21) can not follow the rules with 3 or 4 at C2. So C2 is 9.",
      set: [[12,10]] },
    // 10
    { hint: "The touching cells H3 and G4 can not follow the rules with 1 at G4. So G4 is 0.",
      set: [[36,1]] },
    // 11
    { hint: "Column D (sum 18) can not follow the rules with 2, 7 or 9 at D3. So D3 is 6.",
      set: [[23,7]] },
    // 12
    { hint: "Column D (sum 18) can not follow the rules with 3, 5 or 7 at D4. So D4 is 1.",
      set: [[33,2]] },
    // 13
    { hint: "Column A (sum 17) can not follow the rules with 3 or 7 at A4. So A4 is 5.",
      set: [[30,6]] },
    // 14
    { hint: "Column A (sum 17) can not follow the rules with 0, 4, 7 or 9 at A5. So A5 is 3.",
      set: [[40,4]] },
    // 15
    { hint: "Column G (sum 19) can not follow the rules with 0, 7 or 9 at G5. So G5 is 4.",
      set: [[46,5]] },
    // 16
    { hint: "Column C (sum 21) can not follow the rules with 3 at C4. So C4 is 7.",
      set: [[32,8]] },
    // 17
    { hint: "Row 4 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at J4. So J4 is 3.",
      set: [[39,4]] },
    // 18
    { hint: "Column C (sum 21) can not follow the rules with 7 or 9 at C5. So C5 is 0.",
      set: [[42,1]] },
    // 19
    { hint: "Column E (sum 25) can not follow the rules with 7 or 8 at E1. So E1 is 2.",
      set: [[4,3]] },
    // 20
    { hint: "Column E (sum 25) can not follow the rules with 3 at E2. So E2 is 4.",
      set: [[14,5]] },
    // 21
    { hint: "Row 2 can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at I2. So I2 is 3.",
      set: [[18,4]] },
    // 22
    { hint: "Column E (sum 25) can not follow the rules with 7 or 9 at E3. So E3 is 2.",
      set: [[24,3]] },
    // 23
    { hint: "Column E (sum 25) can not follow the rules with 7 at E5. So E5 is 9.",
      set: [[44,10]] },
    // 24
    { hint: "Row 5 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at I5. So I5 is 7.",
      set: [[48,8]] },
    // 25
    { hint: "Column I (sum 31) can not follow the rules with 7 at I1. So I1 is 8.",
      set: [[8,9]] },
    // 26
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at J1. So J1 is 7.",
      set: [[9,8]] },
    // 27
    { hint: "Column I (sum 31) can not follow the rules with 7 at I3. So I3 is 9.",
      set: [[28,10]] },
    // 28
    { hint: "Row 3 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at J3. So J3 is 7.",
      set: [[29,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

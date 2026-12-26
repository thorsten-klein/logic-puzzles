// Tenner Grid, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjQsInMiOiIyMCwyMCwxOCwxNiwyNiwxMywyMiw5LDI1LDExIiwiZyI6IjA5MTguLi4yNTQzNC4yLjA3Ljg2Li4uLjMuLjA3MS4uLi43OC42Li4ifX0',
  steps: [
    // 1
    { hint: "Column H (sum 9) can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at H2. So H2 is 1.",
      set: [[17,2]] },
    // 2
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 4, 5, 8 or 9 at E1. E1 is 3, 6 or 7.\nColumn E (sum 26) can not follow the rules with 3 or 6 at E1. So E1 is 7.",
      set: [[4,8]] },
    // 3
    { hint: "Column E (sum 26) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at E2. So E2 is 9.",
      set: [[14,10]] },
    // 4
    { hint: "Row 2 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at C2. So C2 is 5.",
      set: [[12,6]] },
    // 5
    { hint: "Column I (sum 25) can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at I4. So I4 is 5.",
      set: [[38,6]] },
    // 6
    { hint: "Column J (sum 11) can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at J4. So J4 is 0.",
      set: [[39,1]] },
    // 7
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 4, 5, 7, 8 or 9 at F1. F1 is 3 or 6.\nColumn F (sum 13) can not follow the rules with 6 at F1. So F1 is 3.",
      set: [[5,4]] },
    // 8
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 3, 4, 5, 7, 8 or 9 at G1. So G1 is 6.",
      set: [[6,7]] },
    // 9
    { hint: "Column F (sum 13) can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at F3. So F3 is 2.",
      set: [[25,3]] },
    // 10
    { hint: "Row 4 can not follow the rules with 0, 5, 6, 7 or 8 at A4. A4 is 1, 2, 3, 4 or 9.\nColumn A (sum 20) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at A3. So A3 is 8.",
      set: [[20,9]] },
    // 11
    { hint: "Column A (sum 20) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at A4. So A4 is 9.",
      set: [[30,10]] },
    // 12
    { hint: "Row 3 can not follow the rules with 0, 1, 2, 3, 7 or 8 at B3. B3 is 4, 5, 6 or 9.\nColumn B (sum 20) can not follow the rules with 4 or 9 at B3. B3 is 5 or 6.\nThe touching cells C2 and B3 can not follow the rules with 5 at B3. So B3 is 6.",
      set: [[21,7]] },
    // 13
    { hint: "Column B (sum 20) can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at B4. So B4 is 1.",
      set: [[31,2]] },
    // 14
    { hint: "Row 4 can not follow the rules with 0, 1, 5, 6, 7, 8 or 9 at C4. C4 is 2, 3 or 4.\nRow 4 can not follow the rules with 0, 1, 5, 6, 7, 8 or 9 at D4. D4 is 2, 3 or 4.\nColumn D (sum 16) can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at D3. So D3 is 4.",
      set: [[23,5]] },
    // 15
    { hint: "Column D (sum 16) can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at D4. So D4 is 2.",
      set: [[33,3]] },
    // 16
    { hint: "Row 3 can not follow the rules with 0, 1, 2, 3, 4, 6, 7 or 8 at C3. C3 is 5 or 9.\nColumn C (sum 18) can not follow the rules with 5 at C3. So C3 is 9.",
      set: [[22,10]] },
    // 17
    { hint: "Row 3 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at G3. So G3 is 5.",
      set: [[26,6]] },
    // 18
    { hint: "Column C (sum 18) can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at C4. So C4 is 3.",
      set: [[32,4]] },
    // 19
    { hint: "Row 4 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at G4. So G4 is 4.",
      set: [[36,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

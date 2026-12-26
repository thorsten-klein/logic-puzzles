// Tenner Grid, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjUsInMiOiIxNiwyMSwyMiwzNiwxOSwyMCwyNSwyNiwxNiwyNCIsImciOiI2Mi44MzQwLjE5NDgxOTI1Ni4wLi4uLi4uLjkuLjU0Ljk3LjAuNi4zLjczNi4uOC41LiIsInByZXNldCI6IjAsMCw2LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at H1. So H1 is 7.",
      set: [[7,8]] },
    // 2
    { hint: "Column C (sum 22) can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at C3. So C3 is 4.",
      set: [[22,5]] },
    // 3
    { hint: "Column D (sum 36) can not follow the rules with 0, 1, 2, 3, 4, 5, 7, 8 or 9 at D3. So D3 is 6.",
      set: [[23,7]] },
    // 4
    { hint: "Column G (sum 25) can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at G4. So G4 is 2.",
      set: [[36,3]] },
    // 5
    { hint: "Row 2 can not follow the rules with 0, 1, 2, 4, 5, 6, 8 or 9 at H2. H2 is 3 or 7.\nColumn H (sum 26) can not follow the rules with 7 at H2. So H2 is 3.",
      set: [[17,4]] },
    // 6
    { hint: "Row 2 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at J2. So J2 is 7.",
      set: [[19,8]] },
    // 7
    { hint: "Row 4 can not follow the rules with 0, 2, 3, 4, 6, 7 or 9 at B4. B4 is 1, 5 or 8.\nColumn B (sum 21) can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at B3. So B3 is 3.",
      set: [[21,4]] },
    // 8
    { hint: "Column B (sum 21) can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at B4. So B4 is 1.",
      set: [[31,2]] },
    // 9
    { hint: "Row 4 can not follow the rules with 0, 1, 2, 3, 4, 6, 7 or 9 at E4. E4 is 5 or 8.\nRow 4 can not follow the rules with 0, 1, 2, 3, 4, 6, 7 or 9 at I4. I4 is 5 or 8.\nColumn I (sum 16) can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at I3. So I3 is 2.",
      set: [[28,3]] },
    // 10
    { hint: "Column I (sum 16) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at I4. So I4 is 8.",
      set: [[38,9]] },
    // 11
    { hint: "Row 4 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at E4. So E4 is 5.",
      set: [[34,6]] },
    // 12
    { hint: "Row 3 can not follow the rules with 2, 3, 4, 5, 6 or 9 at A3. A3 is 0, 1, 7 or 8.\nColumn A (sum 16) can not follow the rules with 7 or 8 at A3. A3 is 0 or 1.\nThe touching cells A3 and B4 can not follow the rules with 1 at A3. So A3 is 0.",
      set: [[20,1]] },
    // 13
    { hint: "Column A (sum 16) can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at A5. So A5 is 2.",
      set: [[40,3]] },
    // 14
    { hint: "Row 3 can not follow the rules with 0, 2, 3, 4, 5, 6 or 9 at E3. E3 is 1, 7 or 8.\nRow 5 can not follow the rules with 2, 3, 5, 6, 7 or 8 at E5. E5 is 0, 1, 4 or 9.\nColumn E (sum 19) can not follow the rules with 1 or 7 at E3. So E3 is 8.",
      set: [[24,9]] },
    // 15
    { hint: "Column E (sum 19) can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at E5. So E5 is 1.",
      set: [[44,2]] },
    // 16
    { hint: "Column J (sum 24) can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at J5. So J5 is 0.",
      set: [[49,1]] },
    // 17
    { hint: "Row 3 can not follow the rules with 0, 2, 3, 4, 5, 6, 8 or 9 at F3. F3 is 1 or 7.\nColumn F (sum 20) can not follow the rules with 1 at F3. So F3 is 7.",
      set: [[25,8]] },
    // 18
    { hint: "Row 3 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at H3. So H3 is 1.",
      set: [[27,2]] },
    // 19
    { hint: "Column F (sum 20) can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at F5. So F5 is 4.",
      set: [[45,5]] },
    // 20
    { hint: "Row 5 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at H5. So H5 is 9.",
      set: [[47,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

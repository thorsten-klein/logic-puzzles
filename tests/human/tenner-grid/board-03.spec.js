// Tenner Grid, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjUsInMiOiIzMCwxNiwyMywyNSwyNywyNiwyMSwxOSwxNywyMSIsImciOiI1OC42LjkyMDMxLjE3LjAzNDUuLjMyMDUuLjguLjEuLi42LjMuMTA3NTEuLi4uMi4uNiJ9fQ',
  steps: [
    // 1
    { hint: "Column J (sum 21) can not follow the rules with 0, 1, 2, 3, 4, 5, 7, 8 or 9 at J2. So J2 is 6.",
      set: [[19,7]] },
    // 2
    { hint: "Column B (sum 16) can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at B4. So B4 is 4.",
      set: [[31,5]] },
    // 3
    { hint: "Column G (sum 21) can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at G4. So G4 is 5.",
      set: [[36,6]] },
    // 4
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 3, 5, 6, 8 or 9 at C1. C1 is 4 or 7.\nColumn C (sum 23) can not follow the rules with 7 at C1. So C1 is 4.",
      set: [[2,5]] },
    // 5
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at E1. So E1 is 7.",
      set: [[4,8]] },
    // 6
    { hint: "Column A (sum 30) can not follow the rules with 0, 1, 2, 3, 4, 5, 6 or 7 at A2. A2 is 8 or 9.\nThe touching cells B1 and A2 can not follow the rules with 8 at A2. So A2 is 9.",
      set: [[10,10]] },
    // 7
    { hint: "Column A (sum 30) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at A4. So A4 is 8.",
      set: [[30,9]] },
    // 8
    { hint: "Row 2 can not follow the rules with 0, 1, 3, 4, 5, 6, 7 or 9 at D2. D2 is 2 or 8.\nColumn D (sum 25) can not follow the rules with 2 at D2. So D2 is 8.",
      set: [[13,9]] },
    // 9
    { hint: "Row 2 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at I2. So I2 is 2.",
      set: [[18,3]] },
    // 10
    { hint: "Column D (sum 25) can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at D5. So D5 is 0.",
      set: [[43,1]] },
    // 11
    { hint: "Row 4 can not follow the rules with 0, 1, 3, 4, 5, 6, 7 or 8 at C4. C4 is 2 or 9.\nColumn C (sum 23) can not follow the rules with 2 at C4. So C4 is 9.",
      set: [[32,10]] },
    // 12
    { hint: "Row 4 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at E4. So E4 is 2.",
      set: [[34,3]] },
    // 13
    { hint: "Column E (sum 27) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at E3. So E3 is 9.",
      set: [[24,10]] },
    // 14
    { hint: "Column C (sum 23) can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at C5. So C5 is 3.",
      set: [[42,4]] },
    // 15
    { hint: "Column E (sum 27) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at E5. So E5 is 9.",
      set: [[44,10]] },
    // 16
    { hint: "Row 5 can not follow the rules with 0, 1, 2, 3, 5, 6 or 9 at F5. F5 is 4, 7 or 8.\nColumn F (sum 26) can not follow the rules with 0, 1, 2, 3, 5, 6, 8 or 9 at F3. F3 is 4 or 7.\nThe touching cells G2 and F3 can not follow the rules with 4 at F3. So F3 is 7.",
      set: [[25,8]] },
    // 17
    { hint: "Column F (sum 26) can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at F5. So F5 is 4.",
      set: [[45,5]] },
    // 18
    { hint: "Row 5 can not follow the rules with 0, 1, 2, 3, 4, 5, 6 or 9 at H5. H5 is 7 or 8.\nColumn H (sum 19) can not follow the rules with 0, 1, 2, 3, 4, 5, 7, 8 or 9 at H3. So H3 is 6.",
      set: [[27,7]] },
    // 19
    { hint: "Row 3 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at I3. So I3 is 4.",
      set: [[28,5]] },
    // 20
    { hint: "Column H (sum 19) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at H5. So H5 is 7.",
      set: [[47,8]] },
    // 21
    { hint: "Row 5 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at I5. So I5 is 8.",
      set: [[48,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

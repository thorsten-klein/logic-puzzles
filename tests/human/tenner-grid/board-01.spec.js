// Tenner Grid, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjMsInMiOiIzLDE1LDE5LDEyLDE0LDExLDgsMjEsMTgsMTQiLCJnIjoiLjcuNi41MzkuLi4zLi4uLi4uLi4uLjcuLjAuNC4uIn19',
  steps: [
    // 1
    { hint: "Column B (sum 15) can not follow the rules with 1, 2, 3, 6, 8 or 9 at B3. So B3 is 5.",
      set: [[21,6]] },
    // 2
    { hint: "Column F (sum 11) can not follow the rules with 0, 1, 2, 4, 5, 7, 8 or 9 at F2. So F2 is 6.",
      set: [[15,7]] },
    // 3
    { hint: "Column H (sum 21) can not follow the rules with 0, 1, 2, 4, 5, 7 or 9 at H2. So H2 is 8.",
      set: [[17,9]] },
    // 4
    { hint: "Column C (sum 19) can not follow the rules with 0, 1, 2 or 4 at C1. So C1 is 8.",
      set: [[2,9]] },
    // 5
    { hint: "Column C (sum 19) can not follow the rules with 0, 1, 2, 5, 7 or 9 at C2. So C2 is 4.",
      set: [[12,5]] },
    // 6
    { hint: "Column G (sum 8) can not follow the rules with 0, 1, 5, 7 or 9 at G2. So G2 is 2.",
      set: [[16,3]] },
    // 7
    { hint: "Column G (sum 8) can not follow the rules with 1, 2, 6, 8 or 9 at G3. So G3 is 3.",
      set: [[26,4]] },
    // 8
    { hint: "The touching cells H2 and I3 can not follow the rules with 8 at I3. So I3 is 9.",
      set: [[28,10]] },
    // 9
    { hint: "Row 1 can not follow the rules with 1 or 2 at A1. So A1 is 0.",
      set: [[0,1]] },
    // 10
    { hint: "Column A (sum 3) can not follow the rules with 0, 5, 7 or 9 at A2. So A2 is 1.",
      set: [[10,2]] },
    // 11
    { hint: "Column A (sum 3) can not follow the rules with 1, 6 or 8 at A3. So A3 is 2.",
      set: [[20,3]] },
    // 12
    { hint: "Row 1 can not follow the rules with 4 at I1. So I1 is 2.",
      set: [[8,3]] },
    // 13
    { hint: "Column I (sum 18) can not follow the rules with 0, 5 or 9 at I2. So I2 is 7.",
      set: [[18,8]] },
    // 14
    { hint: "The touching cells F1 and E2 can not follow the rules with 5 at E2. So E2 is 9.",
      set: [[14,10]] },
    // 15
    { hint: "Column E (sum 14) can not follow the rules with 1 at E1. So E1 is 4.",
      set: [[4,5]] },
    // 16
    { hint: "Row 1 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at J1. So J1 is 1.",
      set: [[9,2]] },
    // 17
    { hint: "Column E (sum 14) can not follow the rules with 6 or 8 at E3. So E3 is 1.",
      set: [[24,2]] },
    // 18
    { hint: "Column D (sum 12) can not follow the rules with 5 at D2. So D2 is 0.",
      set: [[13,1]] },
    // 19
    { hint: "Row 2 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at J2. So J2 is 5.",
      set: [[19,6]] },
    // 20
    { hint: "Column D (sum 12) can not follow the rules with 8 at D3. So D3 is 6.",
      set: [[23,7]] },
    // 21
    { hint: "Row 3 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at J3. So J3 is 8.",
      set: [[29,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

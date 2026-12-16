// Tenner Grid, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjUsInMiOiIxMiwyOSwzNCwzMywxNCwxNCwyMCwxOSwzMiwxOCIsImciOiIwNjg0MjMuNTcuLi4uNy4uLi4uMS4uLi4uLjMwLjIuLi40LjAuLjguLi42OS4uNC4zNSJ9fQ',
  steps: [
    // 1
    { hint: "Column D (sum 33) can not follow the rules with 1, 4, 5, 6, 7 or 8 at D3. So D3 is 9.",
      set: [[23,10]] },
    // 2
    { hint: "Column J (sum 18) can not follow the rules with 1 at J1. So J1 is 9.",
      set: [[9,10]] },
    // 3
    { hint: "Row 1 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at G1. So G1 is 1.",
      set: [[6,2]] },
    // 4
    { hint: "Column J (sum 18) can not follow the rules with 2, 3, 5, 6, 7 or 9 at J4. So J4 is 1.",
      set: [[39,2]] },
    // 5
    { hint: "The touching cells H1 and G2 can not follow the rules with 5 at G2. So G2 is 6.",
      set: [[16,7]] },
    // 6
    { hint: "Column G (sum 20) can not follow the rules with 2, 3, 5, 7 or 9 at G4. So G4 is 6.",
      set: [[36,7]] },
    // 7
    { hint: "The touching cells J1 and I2 can not follow the rules with 9 at I2. So I2 is 8.",
      set: [[18,9]] },
    // 8
    { hint: "Column I (sum 32) can not follow the rules with 1, 4, 5, 7 or 8 at I3. So I3 is 6.",
      set: [[28,7]] },
    // 9
    { hint: "The touching cells C3 and D4 can not follow the rules with 4 at C3. So C3 is 8.",
      set: [[22,9]] },
    // 10
    { hint: "Column C (sum 34) can not follow the rules with 3 at C2. So C2 is 5.",
      set: [[12,6]] },
    // 11
    { hint: "Column C (sum 34) can not follow the rules with 2, 3, 5 or 9 at C4. So C4 is 7.",
      set: [[32,8]] },
    // 12
    { hint: "The touching cells E2 and D3 can not follow the rules with 9 at E2. So E2 is 0.",
      set: [[14,1]] },
    // 13
    { hint: "The touching cells D2 and E3 can not follow the rules with 7 at E3. So E3 is 1.",
      set: [[24,2]] },
    // 14
    { hint: "Column F (sum 14) can not follow the rules with 0, 1, 7 or 8 at F5. So F5 is 2.",
      set: [[45,3]] },
    // 15
    { hint: "Column E (sum 14) can not follow the rules with 2, 5 or 9 at E4. So E4 is 3.",
      set: [[34,4]] },
    // 16
    { hint: "Column E (sum 14) can not follow the rules with 0, 1 or 7 at E5. So E5 is 8.",
      set: [[44,9]] },
    // 17
    { hint: "The touching cells E1 and F2 can not follow the rules with 2 at F2. So F2 is 4.",
      set: [[15,5]] },
    // 18
    { hint: "Column F (sum 14) can not follow the rules with 4 or 7 at F3. So F3 is 5.",
      set: [[25,6]] },
    // 19
    { hint: "Column B (sum 29) can not follow the rules with 7 at B3. So B3 is 4.",
      set: [[21,5]] },
    // 20
    { hint: "Row 3 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at A3. So A3 is 7.",
      set: [[20,8]] },
    // 21
    { hint: "Column A (sum 12) can not follow the rules with 5 or 9 at A4. So A4 is 2.",
      set: [[30,3]] },
    // 22
    { hint: "Column B (sum 29) can not follow the rules with 5 at B4. So B4 is 9.",
      set: [[31,10]] },
    // 23
    { hint: "Row 4 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at H4. So H4 is 5.",
      set: [[37,6]] },
    // 24
    { hint: "The touching cells C4 and B5 can not follow the rules with 7 at B5. So B5 is 1.",
      set: [[41,2]] },
    // 25
    { hint: "Column A (sum 12) can not follow the rules with 2 or 9 at A2. So A2 is 3.",
      set: [[10,4]] },
    // 26
    { hint: "Column A (sum 12) can not follow the rules with 7 at A5. So A5 is 0.",
      set: [[40,1]] },
    // 27
    { hint: "Row 5 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at H5. So H5 is 7.",
      set: [[47,8]] },
    // 28
    { hint: "Column B (sum 29) can not follow the rules with 2 at B2. So B2 is 9.",
      set: [[11,10]] },
    // 29
    { hint: "Row 2 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at H2. So H2 is 2.",
      set: [[17,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}

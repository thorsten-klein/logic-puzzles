// Tenner Grid, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjYsInMiOiIzNCwzMSwxMiwzMSwyOCwxOCwzMCwyNCwzNSwyNyIsImciOiIuNTM0NzIxNi4wNzYwODM0NS4xOTM0LjkuLjgwLjYuLi4uLjM1OTg0OC40OTIuNi43NTA5Mi44Ny40Ni4ifX0',
  steps: [
    // 1
    { hint: "Column A (sum 34) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at A1. So A1 is 9.",
      set: [[0,10]] },
    // 2
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at I1. So I1 is 8.",
      set: [[8,9]] },
    // 3
    { hint: "Row 2 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at H2. So H2 is 2.",
      set: [[17,3]] },
    // 4
    { hint: "Column I (sum 35) can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at I3. So I3 is 5.",
      set: [[28,6]] },
    // 5
    { hint: "Column A (sum 34) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at A4. So A4 is 7.",
      set: [[30,8]] },
    // 6
    { hint: "Column H (sum 24) can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at H5. So H5 is 3.",
      set: [[47,4]] },
    // 7
    { hint: "Column G (sum 30) can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at G6. So G6 is 5.",
      set: [[56,6]] },
    // 8
    { hint: "Column J (sum 27) can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at J6. So J6 is 3.",
      set: [[59,4]] },
    // 9
    { hint: "Row 6 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at D6. So D6 is 1.",
      set: [[53,2]] },
    // 10
    { hint: "Column D (sum 31) can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at D4. So D4 is 0.",
      set: [[33,1]] },
    // 11
    { hint: "Row 4 can not follow the rules with 0, 3, 4, 5, 7, 8 or 9 at B4. B4 is 1, 2 or 6.\nRow 5 can not follow the rules with 2, 3, 4, 5, 6, 7, 8 or 9 at B5. B5 is 0 or 1.\nColumn B (sum 31) can not follow the rules with 1 or 2 at B4. So B4 is 6.",
      set: [[31,7]] },
    // 12
    { hint: "Column B (sum 31) can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at B5. So B5 is 1.",
      set: [[41,2]] },
    // 13
    { hint: "Row 5 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at F5. So F5 is 0.",
      set: [[45,1]] },
    // 14
    { hint: "Column F (sum 18) can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at F3. So F3 is 2.",
      set: [[25,3]] },
    // 15
    { hint: "Row 3 can not follow the rules with 0, 2, 3, 4, 5, 6, 8 or 9 at C3. C3 is 1 or 7.\nColumn C (sum 12) can not follow the rules with 7 at C3. So C3 is 1.",
      set: [[22,2]] },
    // 16
    { hint: "Row 3 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at E3. So E3 is 7.",
      set: [[24,8]] },
    // 17
    { hint: "Column C (sum 12) can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at C4. So C4 is 2.",
      set: [[32,3]] },
    // 18
    { hint: "Row 4 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at E4. So E4 is 1.",
      set: [[34,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
